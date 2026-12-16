'use client';
import { useState } from 'react';
import Pic from './Pic';
import Swap from './Swap';
import touch from '@/lib/touch';
import { FACILITIES } from '@/lib/data';
export default function Resort() {
  const [i, set] = useState(0);
  const keys = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + FACILITIES.length) % FACILITIES.length; set(n); e.currentTarget.children[n].focus(); };
  return <section className="sec resort" id="resort" {...touch((v) => set(+v))}><div className="glow" />
    <div className="text" data-rise><h2>In the thick of the forest</h2>
      <p>TanaDewa is built in the thick of the Ubud forest, on a hill above rice paddies and a winding river. Mornings start with a sunrise over the trees and birdsong. The <span className="touch" data-touch="0">infinity pool</span> has its own bar, the <span className="touch" data-touch="3">gym</span> looks across the forest, and the <span className="touch" data-touch="2">library</span> serves tea, coffee and snacks. <span className="touch" data-touch="1">Yoga classes</span> in the hut are arranged on request, and a scheduled shuttle runs to Ubud Centre.</p>
      <div className="tabs" role="tablist" aria-label="Places at the resort" onKeyDown={keys}>{FACILITIES.map((f, n) => <button key={f.id} role="tab" type="button" aria-selected={n === i} aria-controls="places" tabIndex={n === i ? 0 : -1} onClick={() => set(n)} data-touch={n}>{f.name}</button>)}</div>
      <p className="note">Rated 8.7 out of 10 by Booking.com guests in 2026.</p>
    </div>
    <div className="photos" id="places" role="tabpanel" aria-label={FACILITIES[i].name}>
      <div className="photo tall" data-reveal="up"><Pic name="resort" alt="The resort on its hill, surrounded by palms and forest" sizes="(max-width:899px) 100vw, 34vw" pos="62% 50%" /></div>
      <Swap mode="leaf" pic={FACILITIES[i].pics[0]} sizes="(max-width:899px) 50vw, 28vw" className="a" reveal="down" />
      <Swap mode="leaf" pic={FACILITIES[i].pics[1]} sizes="(max-width:899px) 50vw, 28vw" className="b" reveal="up" delay={90} />
    </div>
  </section>;
}
