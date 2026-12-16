'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import touch from '@/lib/touch';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Swap from './Swap';
import Panel from './Panel';
import { fern, stopOf, AT, VB } from '@/lib/fern';
import { ROOMS, IN_EVERY_ROOM, VILLA_PERKS } from '@/lib/data';
gsap.registerPlugin(useGSAP, ScrollTrigger);
const LENS = ROOMS.map((r) => r.len), START = fern(stopOf(0), LENS), OPEN = fern(1, LENS);
const near = (p) => AT.reduce((b, _, i) => (Math.abs(stopOf(i) - p) < Math.abs(stopOf(b) - p) ? i : b), 0);
export default function Stay() {
  const [i, setI] = useState(0), [used, setUsed] = useState(false), [lead, setLead] = useState(0);
  const root = useRef(null), svg = useRef(null), tip = useRef(null), g = useRef({ p: stopOf(0) }), cur = useRef(0), drag = useRef(null), calm = useRef(0);
  const draw = () => {
    const m = fern(g.current.p, LENS), s = svg.current; if (!s) return;
    s.querySelector('.stem').setAttribute('d', m.stem);
    s.querySelectorAll('.leaf').forEach((el, n) => { const l = m.leaves[n]; el.children[0].setAttribute('d', l.d); el.children[1].setAttribute('d', l.vein); el.children[2].setAttribute('transform', `translate(${l.tx.toFixed(1)} ${l.ty.toFixed(1)})`); el.children[2].style.opacity = Math.max(0, l.open * 2 - 1); el.style.pointerEvents = l.open > 0.5 ? '' : 'none'; });
    const k = Math.min(s.clientWidth / VB[0], s.clientHeight / VB[1]);
    tip.current.style.transform = `translate(${m.tip[0] * k}px, ${(s.clientHeight - VB[1] * k) / 2 + m.tip[1] * k}px)`;
  };
  const pick = (n) => { if (n !== cur.current) { cur.current = n; setI(n); setLead(0); } };
  const { contextSafe } = useGSAP(() => {
    draw();
    const ro = new ResizeObserver(draw); ro.observe(svg.current);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      ScrollTrigger.create({ trigger: svg.current, start: 'top 65%', once: true, onEnter: () => { if (!drag.current) gsap.timeline({ onUpdate: draw }).to(g.current, { p: stopOf(0) + 0.13, duration: 0.9, ease: 'sine.inOut' }).to(g.current, { p: stopOf(0), duration: 0.8, ease: 'sine.inOut' }); } });
    else { g.current.p = 1; draw(); }
    return () => ro.disconnect();
  }, { scope: root });
  const settle = contextSafe((n, fast) => {
    pick(n); setUsed(true); gsap.killTweensOf(g.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { g.current.p = 1; draw(); return; }
    gsap.to(g.current, { p: stopOf(n), duration: fast ? 0.45 : 0.75, ease: 'back.out(1.25)', onUpdate: draw });
  });
  const down = (e) => { if (e.button || drag.current) return; gsap.killTweensOf(g.current); drag.current = { id: e.pointerId, x: e.clientX, p: g.current.p, moved: false }; };
  const move = (e) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved) { if (Math.abs(dx) < 5) return; d.moved = true; svg.current.parentNode.setPointerCapture(e.pointerId); svg.current.parentNode.classList.add('held'); }
    let p = d.p + dx / (svg.current.clientWidth * 0.82);
    const lo = stopOf(0); if (p < lo) p = lo - (lo - p) * 0.3; if (p > 1) p = 1 + (p - 1) * 0.15;
    g.current.p = Math.max(0, Math.min(1.04, p)); draw(); pick(near(g.current.p));
  };
  const up = (e) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return; drag.current = null; calm.current = Date.now() + 600; svg.current.parentNode.classList.remove('held');
    if (d.moved) settle(near(g.current.p));
    else { const l = e.target.closest?.('[data-n]'); if (l) settle(+l.dataset.n); }
  };
  const key = (e) => { const n = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, Home: 0, End: 5 }[e.key]; if (n === undefined) return; e.preventDefault(); settle(Math.max(0, Math.min(5, n)), true); };
  const feel = (v) => { if (drag.current || Date.now() < calm.current) return; if (v[0] === 'p') setLead(+v[1]); else if (+v !== cur.current) settle(+v); };
  const r = ROOMS[i], pic = (n) => r.pics[(n + lead) % 3];
  return <section className="sec stay" id="stay" ref={root} {...touch(feel, () => setLead(0))}><div className="glow" />
    <div className="text"><h2 data-rise>Unfurl more room</h2>
      <div className="fern" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-rise>
        <svg ref={svg} preserveAspectRatio="xMinYMid meet" viewBox={`0 0 ${VB[0]} ${VB[1]}`} aria-hidden="true"><g className="ghost"><path d={OPEN.stem} />{OPEN.leaves.map((l, n) => <path d={l.d} key={n} data-n={n} data-touch={n} />)}</g><path className="stem" d={START.stem} />
          {START.leaves.map((l, n) => <g className={`leaf ${n === i ? 'on' : ''}`} data-n={n} data-touch={n} key={n}><path className="blade" d={l.d} /><path className="vein" d={l.vein} /><text transform={`translate(${l.tx.toFixed(1)} ${l.ty.toFixed(1)})`} dy=".35em" style={{ opacity: l.open > 0.5 ? 1 : 0 }}>{ROOMS[n].leaf}</text></g>)}</svg>
        <div ref={tip} className="tip" role="slider" tabIndex={0} aria-label="Unfurl the fern to compare rooms" aria-valuemin={1} aria-valuemax={6} aria-valuenow={i + 1} aria-valuetext={`${r.name}, ${r.facts[0]}`} onKeyDown={key}><span /></div>
        <p className={`hint ${used ? 'gone' : ''}`} aria-hidden="true">Pull the curl</p>
      </div>
      <div className="names" data-rise>{ROOMS.map((x, n) => <button type="button" key={x.id} aria-pressed={n === i} data-touch={n} onClick={() => settle(n)}>{x.tab}</button>)}</div>
      <div className="room" aria-live="polite" data-rise><h3>{r.name}</h3><p>{r.text}</p><ul className="facts">{r.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>
      <div className="row" data-rise><a className="btn" href="#book" data-touch="p1" data-book={`stay:${r.id}`}>Ask about this room</a>
        <Panel touch="p2" label="What's included" title="Included in your stay"><h3>In every room</h3><ul className="ticks">{IN_EVERY_ROOM.map((x) => <li key={x}>{x}</li>)}</ul><h3>Extra in the Intimate and TanaDewa Pool Villas</h3><ul className="ticks">{VILLA_PERKS.map((x) => <li key={x}>{x}</li>)}</ul><p>Rates are given on request for your dates.</p><a className="btn" href="#book" data-book={`stay:${r.id}`}>Ask about your dates</a></Panel></div>
    </div>
    <div className="photos"><Swap pic={pic(0)} sizes="(max-width:899px) 100vw, 54vw" className="big" reveal="left" /><Swap reveal="up" pic={pic(1)} sizes="(max-width:899px) 50vw, 27vw" delay={70} /><Swap reveal="up" pic={pic(2)} sizes="(max-width:899px) 50vw, 27vw" delay={140} /></div>
  </section>;
}
