'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
gsap.registerPlugin(useGSAP);
const TURNS = [0, 1.6, -1.2, 2.2, -1.8, 1];
// A stack of cards. The front card slides out and goes behind the last one; `front` says which card should be on top.
export default function Deck({ cards, front, onFront }) {
  const root = useRef(null), go = useRef(() => {}), hand = useRef({ far: 0, last: 0 });
  const { contextSafe } = useGSAP((_, safe) => {
    const els = gsap.utils.toArray('.card', root.current), n = els.length, away = new Set(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pos = 0, waiting = [], intro;
    const slot = (i) => (i - pos + n) % n;
    const pose = (s) => ({ x: (s * 75) / (n - 1), y: (s * -50) / (n - 1), rotation: s === n - 1 ? 1 : TURNS[s % TURNS.length], rotationY: -9, rotationX: 4, scale: 1 - (s * 0.09) / (n - 1) });
    const settle = (i, duration, ease = 'power3.out') => gsap.to(els[i], { ...pose(slot(i)), duration: still ? 0 : duration, ease, overwrite: true });
    const layout = () => els.forEach((el, i) => { if (away.has(i)) return; gsap.set(el, { zIndex: n - slot(i) }); settle(i, 0.45); });
    const step = safe((dir) => {
      const i = dir > 0 ? pos : (pos - 1 + n) % n;
      pos = (pos + dir + n) % n;
      if (still) { layout(); return; }
      away.add(i); layout();
      gsap.set(els[i], { zIndex: dir > 0 ? n + 2 : 0 });
      const w = els[i].offsetWidth;
      gsap.to(els[i], { x: w * -0.33, y: -24, rotation: -5, rotationY: 16, scale: 1, duration: 0.26, ease: 'power2.out', overwrite: true, onComplete: () => { away.delete(i); gsap.set(els[i], { zIndex: n - slot(i) }); settle(i, 0.42, 'power2.inOut'); } });
    });
    go.current = (to) => {
      if (to !== pos) intro?.progress(1);
      waiting.forEach((c) => c.kill()); waiting = [];
      const ahead = (to - pos + n) % n, dir = ahead <= n / 2 ? 1 : -1, steps = dir > 0 ? ahead : n - ahead;
      for (let k = 0; k < steps; k++) { if (k) waiting.push(gsap.delayedCall(k * 0.1, step, [dir])); else step(dir); }
    };
    els.forEach((el, i) => gsap.set(el, { ...pose(slot(i)), transformPerspective: 1300, zIndex: n - slot(i) }));
    // The cards are dealt onto the stack one by one when it comes into view.
    if (!still) intro = gsap.from(els.slice().reverse(), { x: '+=190', y: '-=70', rotation: 16, opacity: 0, duration: 0.6, stagger: 0.09, ease: 'power3.out', paused: true });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { intro?.play(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(root.current);
    return () => { io.disconnect(); waiting.forEach((c) => c.kill()); };
  }, { scope: root });
  useEffect(() => { go.current(front); }, [front]);
  const deal = contextSafe((d) => { hand.current.last = performance.now(); hand.current.far = 0; onFront((front + d + cards.length) % cards.length); });
  const move = (e) => {
    const h = hand.current;
    if (e.pointerType !== 'mouse') return;
    if (h.x !== undefined) h.far += Math.hypot(e.clientX - h.x, e.clientY - h.y);
    h.x = e.clientX; h.y = e.clientY;
    if (h.far > 140 && performance.now() - h.last > 520) deal(1);
  };
  const leave = () => { hand.current.x = undefined; hand.current.far = 40; };
  const up = (e) => { const s = hand.current.start; hand.current.start = null; if (s === null || s === undefined) return; const d = e.clientX - s; deal(d > 40 && e.pointerType !== 'mouse' ? -1 : 1); };
  return <div className="deck" ref={root} onPointerMove={move} onPointerLeave={leave} onPointerDown={(e) => { if (!e.button) hand.current.start = e.clientX; }} onPointerUp={up} onPointerCancel={() => { hand.current.start = null; }}>
    {cards.map(([k, name, , text], i) => <article key={k} className="card" aria-hidden={i !== front}><div className="card-pic"><Pic name={`act-${k}`} alt={name} sizes="(max-width:899px) 80vw, 26vw" /></div><div className="card-text"><h3>{name}</h3><p>{text}</p></div></article>)}
  </div>;
}
