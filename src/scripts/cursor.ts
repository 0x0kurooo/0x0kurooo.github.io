/**
 * Replaces the mouse pointer with a soft grey dot that
 * - becomes a caret over text,
 * - becomes a highlight around any [data-magnet] element, which leans toward the mouse,
 * - hands over to a second, separate highlight when that element is wide.
 * data-magnet="y x radius": how far the highlight reaches past the element, and its corners.
 */
const DOT = 19;
const WIDE = 120;
const FOLLOW = { stiffness: 650, damping: 42, mass: 0.5 };
const LEAN = { stiffness: 260, damping: 22, mass: 0.6 };

type Box = [x: number, y: number, width: number, height: number, radius: number];

class Spring {
  value: number[];
  speed: number[];
  constructor(public target: number[], private feel: typeof FOLLOW) {
    this.value = [...target];
    this.speed = target.map(() => 0);
  }
  jump(to: number[]) {
    this.target = to;
    this.value = [...to];
    this.speed.fill(0);
  }
  /** Moves on by `time` seconds; returns whether it is still moving. */
  step(time: number) {
    const { stiffness, damping, mass } = this.feel;
    let moving = false;
    this.value.forEach((_, i) => {
      for (let left = time; left > 0; left -= 0.004) {
        const dt = Math.min(left, 0.004);
        this.speed[i] += ((stiffness * (this.target[i] - this.value[i]) - damping * this.speed[i]) / mass) * dt;
        this.value[i] += this.speed[i] * dt;
      }
      if (Math.abs(this.target[i] - this.value[i]) > 0.02 || Math.abs(this.speed[i]) > 0.5) moving = true;
      else this.value[i] = this.target[i];
    });
    return moving;
  }
}

const clamp = (n: number, most: number) => Math.max(-most, Math.min(most, n));

/** The caret for the line of text under the mouse, if there is one. */
function textAt(x: number, y: number): Box | null {
  let node: Node | null = null;
  let offset = 0;
  if (document.caretPositionFromPoint) {
    const at = document.caretPositionFromPoint(x, y);
    [node, offset] = [at?.offsetNode ?? null, at?.offset ?? 0];
  } else {
    const at = document.caretRangeFromPoint?.(x, y);
    [node, offset] = [at?.startContainer ?? null, at?.startOffset ?? 0];
  }
  if (!(node instanceof Text) || !node.parentElement) return null;
  const style = getComputedStyle(node.parentElement);
  const height = parseFloat(style.fontSize) * 1.15;
  const range = document.createRange();
  for (const i of [offset - 1, offset]) {
    if (i < 0 || i >= node.length) continue;
    range.setStart(node, i);
    range.setEnd(node, i + 1);
    for (const r of range.getClientRects()) {
      const gap = Math.max(0, (parseFloat(style.lineHeight) || 0) - r.height) / 2;
      if (x >= r.left - 1 && x <= r.right + 1 && y >= r.top - gap && y <= r.bottom + gap)
        return [x - 1, r.top + (r.height - height) / 2, 2, height, 1];
    }
  }
  return null;
}

export function startCursor() {
  // Without popovers the cursor can't sit above an open story, so keep the normal one.
  if (!('popover' in HTMLElement.prototype)) return () => {};
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make = (name: string) => {
    const el = document.createElement('div');
    el.className = name;
    return el;
  };
  // A popover, so that it can sit above an open story.
  const layer = make('cursor');
  layer.popover = 'manual';
  layer.ariaHidden = 'true';
  const [pane, dot] = [make('pane'), make('dot')];
  layer.append(pane, dot);
  document.body.append(layer);

  const dotBox = new Spring([0, 0, DOT, DOT, DOT / 2], FOLLOW);
  const paneBox = new Spring([0, 0, 0, 0, 0], FOLLOW);
  const leans = new Map<HTMLElement, Spring>();
  let mouse: { x: number; y: number } | null = null;
  let magnet: HTMLElement | null = null;
  let caret: Box | null = null;
  let selecting = false;
  let last = 0;

  const draw = (el: HTMLElement, [x, y, w, h, r]: number[]) => {
    el.style.transform = `translate(${x}px, ${y}px)`;
    el.style.width = `${Math.max(0, w)}px`;
    el.style.height = `${Math.max(0, h)}px`;
    el.style.borderRadius = `${Math.max(0, r)}px`;
  };

  const frame = (now: number) => {
    const time = calm ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    let moving = false;
    for (const box of [dotBox, paneBox, ...leans.values()]) {
      if (calm) box.jump(box.target);
      else if (box.step(time)) moving = true;
    }
    draw(dot, dotBox.value);
    draw(pane, paneBox.value);
    leans.forEach((lean, el) => {
      const [x, y] = lean.value;
      el.style.translate = x || y ? `${x}px ${y}px` : '';
      if (!x && !y && el !== magnet) leans.delete(el);
    });
    if (moving) requestAnimationFrame(frame);
    else last = 0;
  };
  const wake = () => {
    if (last) return;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  const aim = (under: Element | null) => {
    if (!mouse) return;
    const before = magnet;
    // A text selection dragged over a magnet stays a text selection.
    magnet = selecting ? null : under?.closest<HTMLElement>('[data-magnet]') ?? null;
    if (before && before !== magnet) leans.get(before)!.target = [0, 0];
    if (magnet) caret = null;
    else if (!selecting) caret = textAt(mouse.x, mouse.y);

    const round: Box = [mouse.x - DOT / 2, mouse.y - DOT / 2, DOT, DOT, DOT / 2];
    let state = caret ? 'caret' : 'dot';
    // While selecting, the caret keeps its line and follows the mouse sideways.
    dotBox.target = caret ? [mouse.x - 1, caret[1], caret[2], caret[3], caret[4]] : round;
    if (magnet) {
      if (!leans.has(magnet)) leans.set(magnet, new Spring([0, 0], LEAN));
      const lean = leans.get(magnet)!;
      const [padY, padX, radius] = magnet.dataset.magnet!.split(' ').map(Number);
      const r = magnet.getBoundingClientRect();
      // Measured where the element rests, not where it currently leans.
      const [left, top] = [r.left - lean.value[0], r.top - lean.value[1]];
      const [dx, dy] = [mouse.x - left - r.width / 2, mouse.y - top - r.height / 2];
      if (!calm) lean.target = [clamp(dx * 0.08, 4), clamp(dy * 0.08, 4)];
      const box: Box = [left - padX + clamp(dx * 0.16, 8), top - padY + clamp(dy * 0.16, 8), r.width + 2 * padX, r.height + 2 * padY, radius];
      const wide = Math.max(box[2], box[3]) > WIDE;
      state = wide ? 'wide' : 'magnet';
      if (!wide) dotBox.target = box;
      else if (layer.dataset.state === 'wide') paneBox.target = box;
      else paneBox.jump(box);
    }
    layer.dataset.state = state;
    wake();
  };

  const look = () => mouse && aim(document.elementFromPoint(mouse.x, mouse.y));
  const hide = () => {
    mouse = caret = null;
    if (magnet) leans.get(magnet)!.target = [0, 0];
    magnet = null;
    layer.dataset.state = 'hidden';
    wake();
  };

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') {
      root.classList.remove('has-cursor');
      return hide();
    }
    const entering = !mouse;
    mouse = { x: e.clientX, y: e.clientY };
    if (!layer.matches(':popover-open')) layer.showPopover();
    root.classList.add('has-cursor');
    if (entering) dotBox.jump([mouse.x - DOT / 2, mouse.y - DOT / 2, DOT, DOT, DOT / 2]);
    aim(e.target instanceof Element ? e.target : null);
  };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerdown', (e) => {
    move(e);
    selecting = !!caret;
    layer.classList.add('press');
  }, { passive: true });
  for (const type of ['pointerup', 'pointercancel'] as const)
    addEventListener(type, () => {
      selecting = false;
      layer.classList.remove('press');
      requestAnimationFrame(look);
    });
  addEventListener('scroll', look, { passive: true, capture: true });
  addEventListener('resize', look);
  root.addEventListener('mouseleave', hide);

  /** Call after a dialog opens or closes: puts the cursor back on top and looks again. */
  return () => {
    if (layer.matches(':popover-open')) {
      layer.hidePopover();
      layer.showPopover();
    }
    look();
    setTimeout(look, 600);
  };
}
