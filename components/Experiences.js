'use client';
import { useState } from 'react';
import Deck from './Deck';
import Swap from './Swap';
import touch from '@/lib/touch';
import { ACTIVITIES, WEDDING_PACKAGES } from '@/lib/data';
const GROUPS = Object.keys(ACTIVITIES);
const WED = [['wed1', 'Wedding stage with flowers and chandeliers under green drapes'], ['wed2', 'White chairs set for a garden ceremony'], ['wed3', 'A couple with their celebrant beside tall windows']];
export default function Experiences() {
  const [tab, setTab] = useState('explore'), [group, setGroup] = useState(GROUPS[0]), [turn, setTurn] = useState(0);
  const [front, setFront] = useState(0);
  const cards = ACTIVITIES[group], top = cards[front];
  const arrows = (e) => { const b = [...e.currentTarget.querySelectorAll('button')], at = b.indexOf(document.activeElement), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || at < 0) return; e.preventDefault(); const x = b[(at + d + b.length) % b.length]; x.focus(); x.click(); };
  const open = (x) => { setTab('explore'); if (x !== group) { setGroup(x); setFront(0); } };
  const feel = (v) => { const [k, x] = v.split(':'); if (k === 'tab') setTab(x); if (k === 'group') open(x); if (k === 'card') setFront(+x); if (k === 'wed') setTurn(+x); };
  const wed = (n) => WED[(n + turn) % 3];
  return <section className="sec exp" id="experiences" {...touch(feel)}><div className="glow" />
    <div className="head" data-rise><h2><span data-touch="group:Outdoors">Days out</span>, <span data-touch="tab:weddings">vows</span> and <span data-touch="group:At the resort">quiet hours</span></h2>
      <div className="tabs big" role="tablist" aria-label="Experiences" onKeyDown={arrows}>{[['explore', 'Explore'], ['weddings', 'Weddings']].map(([id, t]) => <button key={id} id={`t-${id}`} type="button" role="tab" aria-selected={tab === id} aria-controls={`p-${id}`} tabIndex={tab === id ? 0 : -1} data-touch={`tab:${id}`} onClick={() => setTab(id)}>{t}</button>)}</div></div>
    {tab === 'explore' ? <div className="explore" id="p-explore" role="tabpanel" aria-labelledby="t-explore" key="e">
      <div className="list" data-rise><div className="tabs" role="group" aria-label="Kind of activity" onKeyDown={arrows}>{GROUPS.map((x) => <button type="button" key={x} aria-pressed={x === group} data-touch={`group:${x}`} onClick={() => open(x)}>{x}</button>)}</div>
        <ul>{cards.map(([k, name, price], i) => <li key={k}><button type="button" aria-pressed={i === front} onClick={() => setFront(i)} data-touch={`card:${i}`}><span>{name}</span><span>{price}</span></button></li>)}</ul>
        <p className="note">Prices in Rupiah. Please reserve at least one day ahead.</p></div>
      <div className="table"><Deck key={group} cards={cards} front={front} onFront={setFront} /><a className="btn" href="#book" data-book={`activity::${top[1]}`}>Ask about {top[1]}</a></div>
    </div> : <div className="weddings" id="p-weddings" role="tabpanel" aria-labelledby="t-weddings" key="w">
      <Swap className="one" pic={wed(0)} sizes="(max-width:899px) 50vw, 24vw" />
      <Swap className="two" pic={wed(1)} sizes="(max-width:899px) 100vw, 34vw" delay={70} />
      <Swap className="three" pic={wed(2)} sizes="(max-width:899px) 50vw, 34vw" pos="50% 25%" delay={140} />
      <div className="text"><h3>Say “I do” above the forest</h3><p>The hilltop setting suits pre-wedding photos, ceremonies and celebrations, with the Ubud forest behind you. Our experienced wedding team works closely with you on every detail and guides you through the whole day. Choose one of four packages as a starting point.</p>
        <ul className="packs">{WEDDING_PACKAGES.map((p, n) => <li key={p}><a href="#book" data-touch={`wed:${n % 3}`} data-book={`wedding::I'm interested in the ${p} package.`}>{p}</a></li>)}</ul><a className="btn" href="#book" data-touch="wed:1" data-book="wedding">Ask about a wedding</a></div>
    </div>}
  </section>;
}
