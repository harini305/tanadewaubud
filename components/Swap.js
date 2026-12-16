'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
// Shows one photo and brings in the next: 'pool' opens along a curve, 'leaf' turns over, 'rise' lifts like a bridge.
const FROM = { pool: 'ellipse(0% 45% at 0% 60%)', rise: 'ellipse(60% 0% at 50% 100%)' };
const TO = { pool: 'ellipse(150% 170% at 0% 60%)', rise: 'ellipse(150% 150% at 50% 100%)' };
export default function Swap({ pic, mode = 'pool', sizes, className = '', delay = 0, pos, reveal }) {
  const [stack, setStack] = useState([pic]);
  const box = useRef(null), want = useRef(pic[0]);
  useEffect(() => {
    if (want.current === pic[0]) return;
    want.current = pic[0];
    setStack((s) => [...s.slice(-1), pic]);
  }, [pic]);
  useEffect(() => {
    if (stack.length < 2) return;
    let off = false; const anims = [];
    const els = box.current.querySelectorAll('.layer'), old = els[0], next = els[1], img = next.querySelector('img');
    const done = () => { if (!off) setStack((s) => s.slice(-1)); };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    next.style.opacity = 0;
    img.loading = 'eager';
    Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1200))]).then(() => {
      if (off) return;
      const ease = 'cubic-bezier(.77,0,.175,1)';
      let last;
      if (still) last = next.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'both' });
      else if (mode === 'leaf') {
        anims.push(old.animate([{ transform: 'perspective(1400px) rotateY(0) rotateZ(0)' }, { transform: 'perspective(1400px) rotateY(-90deg) rotateZ(-4deg)' }, { transform: 'perspective(1400px) rotateY(-180deg) rotateZ(0)' }], { duration: 720, delay, easing: ease, fill: 'both' }));
        next.style.opacity = 1;
        last = next.animate([{ transform: 'perspective(1400px) rotateY(180deg) rotateZ(0)' }, { transform: 'perspective(1400px) rotateY(90deg) rotateZ(-4deg)' }, { transform: 'perspective(1400px) rotateY(0) rotateZ(0)' }], { duration: 720, delay, easing: ease, fill: 'both' });
      } else {
        next.style.opacity = 1;
        last = next.animate([{ clipPath: FROM[mode] }, { clipPath: TO[mode] }], { duration: 760, delay, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'both' });
      }
      anims.push(last);
      last.finished.then(() => { next.style.opacity = ''; done(); anims.forEach((a) => a.cancel()); }).catch(() => {});
    });
    return () => { off = true; anims.forEach((a) => a.cancel()); };
  }, [stack, mode, delay]);
  return <div ref={box} data-reveal={reveal} className={`swapbox ${mode} ${className}`}>{stack.map((p) => <div className="layer" key={p[0]}><Pic name={p[0]} alt={p[1]} sizes={sizes} pos={pos} /></div>)}</div>;
}
