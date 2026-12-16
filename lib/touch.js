// Touching anything marked data-touch="value" with the cursor calls act(value); words with the class "touch" also answer a tap.
let timer, now = null, px = -1, py = -1;
export default function touch(act, leave) {
  return {
    onPointerMove(e) {
      if (e.pointerType !== 'mouse' || e.buttons || (e.clientX === px && e.clientY === py)) return; // the page scrolling under a still cursor is not a touch
      px = e.clientX; py = e.clientY;
      const el = e.target.closest('[data-touch]');
      if (el === now) return;
      now = el; clearTimeout(timer);
      if (el) timer = setTimeout(() => act(el.dataset.touch), 90);
      else if (leave) timer = setTimeout(leave, 160);
    },
    onPointerLeave() { now = null; clearTimeout(timer); leave?.(); },
    onClick(e) { const el = e.target.closest('.touch'); if (el) act(el.dataset.touch); },
  };
}
