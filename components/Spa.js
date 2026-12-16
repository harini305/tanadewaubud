'use client';
import { useState } from 'react';
import Pic from './Pic';
import Panel from './Panel';
import Swap from './Swap';
import touch from '@/lib/touch';
import { ELEMENTS, SPA_MENU } from '@/lib/data';
const MAIN = ['spa', 'Two guests having a massage side by side'];
export default function Spa() {
  const [on, setOn] = useState(null);
  const word = (id) => <span className="touch" data-touch={id}>{id}</span>;
  return <section className="sec spa" id="spa" {...touch(setOn, () => setOn(null))}><div className="glow" />
    <div className="text" data-rise><h2>Four elements, one calm body</h2><p>TanaSpa follows traditional Balinese practice and the nature of {word('earth')}, {word('water')}, {word('fire')} and {word('air')}. Choose an element for your massage, or a longer ritual with a footbath, body scrub and mask. Open daily, 09:00-21:00.</p>
      <div className="row"><a className="btn" href="#book" data-book="activity::Spa treatment">Book a treatment</a>
        <Panel label="Full spa menu" title="TanaSpa menu"><h3>Element massages</h3><dl className="prices">{ELEMENTS.map((e) => <div key={e.id}><dt>{e.name} massage<span>{e.text}</span></dt><dd>{e.prices.map(([m, p]) => <span key={m}>{m} {p}</span>)}</dd></div>)}</dl>
          {SPA_MENU.map(([t, rows, note]) => <div key={t}><h3>{t}</h3>{note && <p>{note}</p>}<dl className="prices">{rows.map(([n, m, p, d]) => <div key={n}><dt>{n}<span>{d}</span></dt><dd><span>{m} {p}</span></dd></div>)}</dl></div>)}
          <p>Prices are in Rupiah (540K is IDR 540,000), subject to 10% government tax and 11% service charge.</p></Panel></div></div>
    <div className="photo wide" data-reveal="right"><Swap className="fill" pic={ELEMENTS.find((e) => e.id === on)?.pic || MAIN} sizes="(max-width:899px) 100vw, 60vw" pos="50% 45%" /></div>
    <div className="cards">{ELEMENTS.map((e) => <div key={e.id} className={`flip ${on === e.id ? 'on' : ''}`} data-touch={e.id} data-deal>
      <button type="button" className="flip-in" aria-expanded={on === e.id} aria-label={`${e.name} massage. ${e.text} ${e.prices.map((p) => p.join(', ')).join('; ')}`} onClick={(v) => setOn(v.nativeEvent.pointerType === 'mouse' || on !== e.id ? e.id : null)}>
        <span className="face front"><Pic name={e.pic[0]} alt="" sizes="(max-width:899px) 50vw, 25vw" /><span className="label">{e.name}</span></span>
        <span className="face back"><span className="label">{e.name}</span><span className="say">{e.text}</span><span className="cost">{e.prices.map(([m, p]) => <span key={m}><span>{m}</span><span>{p}</span></span>)}</span></span>
      </button></div>)}</div>
  </section>;
}
