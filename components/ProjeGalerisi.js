'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { useCeviri } from './useCeviri';
import { PROJELER, KATEGORILER } from '@/lib/projeler';

const sayi = (k) => (k === 'hepsi' ? PROJELER.length : PROJELER.filter((p) => p.kat === k).length);

// Kartın üzerinde fareyi izleyen hafif ışık (yalnızca CSS değişkeni yazar)
function isik(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function ProjeGalerisi() {
  const t = useCeviri();
  const [kat, setKat] = useState('hepsi');

  function sec(k) {
    if (k === kat) return;
    const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Tarayıcı destekliyorsa kartlar yeni yerlerine kayarak geçer
    if (document.startViewTransition && !azHareket) document.startViewTransition(() => flushSync(() => setKat(k)));
    else setKat(k);
  }

  return (
    <>
      <div className="suzgec" role="group" aria-label={t('g.filter')}>
        {KATEGORILER.map((k) => (
          <button key={k} type="button" aria-pressed={kat === k} onClick={() => sec(k)}>
            {t(`g.${k}`)} <span>{sayi(k)}</span>
          </button>
        ))}
      </div>
      <ul className="galeri">
        {PROJELER.map((p) => (
          <li key={p.slug} hidden={kat !== 'hepsi' && p.kat !== kat} style={{ viewTransitionName: `proje-${p.slug}` }}>
            <Link className={p.yeni ? 'kkart enyeni' : p.devam ? 'kkart devam' : 'kkart'} href={`/projeler/${p.slug}`} onPointerMove={isik}>
              {p.yeni && <span className="yeni-rozet">{t('g.new')}</span>}
              {p.devam && <span className="yeni-rozet devam">{t('g.ongoing')}</span>}
              <span className="kimg"><img src={p.img} width="900" height="470" alt="" style={{ objectPosition: `${p.odak} 50%` }} /></span>
              <span className="kgovde">
                <span className="klabel">{t(p.etiket)}</span>
                <strong className="kbaslik">{t(p.baslik)}</strong>
                <span className="kozet">{t(p.ozet)}</span>
                {p.araclar.length > 0 && <span className="karac">{p.araclar.join(' · ')}</span>}
                <span className="kgit">{t('g.open')}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
