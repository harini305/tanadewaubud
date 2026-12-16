'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import touch from '@/lib/touch';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import Swap from './Swap';
import Panel from './Panel';
import { VENUES, CHAPTERS } from '@/lib/data';
import { MENU } from '@/lib/menu';
gsap.registerPlugin(useGSAP);
const Left = ({ c }) => <div className="page l"><div className="dish-pic"><Pic name={c.pic[0]} alt={c.pic[1]} sizes="(max-width:899px) 90vw, 26vw" /></div><h3>{c.title}</h3><p>{c.line}</p></div>;
const Right = ({ c }) => <div className="page r"><ul>{c.dishes.map(([n, p, d]) => <li key={n}><span className="dish">{n}<span>{d}</span></span><span className="price">{p}K</span></li>)}</ul></div>;
const Solo = ({ c }) => <div className="page solo"><Left c={c} /><Right c={c} /></div>;
export default function Dine() {
  const [v, setV] = useState(2), [i, setI] = useState(0), [turn, setTurn] = useState(null), [solo, setSolo] = useState(false);
  const root = useRef(null), leaf = useRef(null), sw = useRef(null), queue = useRef(null);
  useEffect(() => { const m = matchMedia('(max-width: 899px)'), f = () => setSolo(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  const go = (n) => { if (turn) { queue.current = n; return; } if (n === i || n < 0 || n >= CHAPTERS.length) return; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setI(n); return; } setTurn({ a: i, b: n, fwd: n > i }); };
  useEffect(() => { if (!turn && queue.current !== null) { const n = queue.current; queue.current = null; go(n); } }, [turn]);
  useGSAP(() => {
    if (!turn) return;
    const end = () => { setI(turn.b); setTurn(null); };
    const shade = leaf.current.querySelectorAll('.shadow');
    const [from, to] = turn.fwd ? [0, -180] : [-180, 0];
    gsap.timeline({ onComplete: end }).fromTo(leaf.current, { rotationY: from }, { rotationY: to, duration: 0.7, ease: 'power2.inOut' }).fromTo(shade, { opacity: 0 }, { opacity: 0.35, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0);
  }, { dependencies: [turn], scope: root });
  const a = CHAPTERS[turn ? turn.a : i], b = CHAPTERS[turn ? turn.b : i], fwd = turn?.fwd;
  const tap = (e) => { if (sw.current?.used) { sw.current = null; return; } const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; if (x > 0.5) go(i + 1); else go(i - 1); };
  const keys = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = Math.max(0, Math.min(CHAPTERS.length - 1, i + d)); go(n); e.currentTarget.children[n].focus(); };
  return <section className="sec dine" id="dine" ref={root} {...touch((v) => { if (v[0] === 'v') setV(+v[1]); else go(+v[1]); })}>
    <div className="photo-side"><Swap mode="rise" pic={VENUES[v].pic} sizes="(max-width:899px) 100vw, 42vw" pos={v === 2 ? '50% 50%' : undefined} className="bridge" reveal="left" /></div>
    <div className="text"><div className="head" data-rise><h2>Dinner above the trees</h2><a className="btn" data-touch="v2" href="#book" data-book="table">Reserve a table</a></div>
      <p data-rise>Local and international dishes, with views across the Ubud forest from the <span className="touch" data-touch="v2">Sky Terrace.</span></p>
      <div className="venues" role="group" aria-label="Places to eat" data-rise>{VENUES.map((x, n) => <button type="button" key={x.id} aria-pressed={n === v} onClick={() => setV(n)} data-touch={`v${n}`}><span>{x.name}</span><span>{x.hours}</span></button>)}</div>
      <div className="book-wrap" data-reveal="open">
        <div className={`menu ${solo ? 'is-solo' : ''}`} onClick={tap} onPointerDown={(e) => { sw.current = { x: e.clientX }; }} onPointerUp={(e) => { const s = sw.current; if (!s) return; const d = e.clientX - s.x; if (Math.abs(d) > 45) { s.used = true; go(d < 0 ? i + 1 : i - 1); } }}>
          {solo ? <><Solo c={turn ? (fwd ? b : a) : a} />{turn && <div className="sheet" ref={leaf}><div className="side front"><Solo c={fwd ? a : b} /><i className="shadow" /></div><div className="side rear" /></div>}</>
            : <><Left c={turn && !fwd ? b : a} /><Right c={turn && fwd ? b : a} />{turn && <div className="sheet" ref={leaf}><div className="side front"><Right c={fwd ? a : b} /><i className="shadow" /></div><div className="side rear"><Left c={fwd ? b : a} /><i className="shadow" /></div></div>}</>}
        </div>
      </div>
      <div className="chapters" data-rise><div role="group" aria-label="Menu chapters" onKeyDown={keys}>{CHAPTERS.map((c, n) => <button type="button" key={c.name} aria-pressed={n === (turn ? turn.b : i)} data-touch={`c${n}`} onClick={() => go(n)}>{c.name}</button>)}</div>
        <Panel touch="v0" label="Full menu" title="TanaRasa menu"><p>Prices are in thousand Rupiah, subject to 10% government tax and 11% service charge. Please tell our staff about any food allergy or intolerance.</p>{MENU.map(([t, rows]) => <div key={t}><h3>{t}</h3><dl className="prices">{rows.map(([n, p, d]) => <div key={n}><dt>{n}{d && <span>{d}</span>}</dt><dd><span>{p}</span></dd></div>)}</dl></div>)}<a className="btn" href="#book" data-book="table">Reserve a table</a></Panel></div>
    </div>
  </section>;
}
