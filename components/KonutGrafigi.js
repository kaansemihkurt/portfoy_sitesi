'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { GERCEK, SENARYO } from '@/lib/konutVerisi';

const N = GERCEK.length;            // gerçekleşen ay sayısı (Ocak 2013 – Ekim 2026)
const TOPLAM = N + 24;              // + 24 ay tahmin
const TABAN_YIL = 2013;
const ay = (i) => new Date(Date.UTC(TABAN_YIL + Math.floor(i / 12), i % 12, 1));
const I2027 = (2027 - TABAN_YIL) * 12;
const H = 340, UST = 14, ALT = 34, SOL = 44, SAG = 10, MAKS = 300000;

export default function KonutGrafigi({ m, dil }) {
  const kap = useRef(null);
  const [gen, setGen] = useState(960);
  const [sen, setSen] = useState('baz');
  const [bas, setBas] = useState((2020 - TABAN_YIL) * 12);
  const [secili, setSecili] = useState(null);

  useEffect(() => {
    const olc = new ResizeObserver(([e]) => setGen(Math.max(280, Math.round(e.contentRect.width))));
    olc.observe(kap.current);
    return () => olc.disconnect();
  }, []);

  const s = SENARYO[sen];
  const x = (i) => SOL + ((gen - SOL - SAG) * (i - bas)) / (TOPLAM - 1 - bas);
  const y = (v) => H - ALT - ((H - ALT - UST) * v) / MAKS;
  const yol = (nokta) => nokta.map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const deger = (i) => (i < N ? GERCEK[i] : s.t[i - N]);

  const f = useMemo(() => ({
    sayi: new Intl.NumberFormat(dil),
    ay: new Intl.DateTimeFormat(dil, { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  }), [dil]);
  const yil2027 = (k) => SENARYO[k].t.slice(I2027 - N, I2027 - N + 12).reduce((a, b) => a + b, 0);
  const fark = Math.round((yil2027(sen) / yil2027('baz') - 1) * 1000) / 10;

  function gez(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(bas + ((e.clientX - r.left - SOL) / (gen - SOL - SAG)) * (TOPLAM - 1 - bas));
    setSecili(Math.min(TOPLAM - 1, Math.max(bas, i)));
  }

  const adim = gen < 560 ? (bas ? 2 : 4) : bas ? 1 : 2;
  const yillar = [];
  for (let q = TABAN_YIL + bas / 12; q <= 2028; q += adim) yillar.push(q);

  return (
    <div className="kgrafik">
      <div className="kontrol">
        <div className="suzgec" role="group" aria-label={m.senAd}>
          {['kotumser', 'baz', 'iyimser'].map((k) => (
            <button key={k} type="button" aria-pressed={sen === k} onClick={() => setSen(k)}>{m.sen[k][0]}</button>
          ))}
        </div>
        <div className="suzgec" role="group" aria-label={m.araAd}>
          <button type="button" aria-pressed={bas > 0} onClick={() => { setBas((2020 - TABAN_YIL) * 12); setSecili(null); }}>{m.ara[0]}</button>
          <button type="button" aria-pressed={bas === 0} onClick={() => { setBas(0); setSecili(null); }}>{m.ara[1]}</button>
        </div>
      </div>

      <div className="kozetler" aria-live="polite">
        <div><b>{m.milyon(yil2027(sen))}</b><span>{m.t2027}{fark !== 0 && ` (${m.fark(f.sayi.format(Math.abs(fark)), fark > 0)})`}</span></div>
        <div><b>{m.sen[sen][1]}</b><span>{m.faiz}</span></div>
      </div>

      <div ref={kap}>
        <svg width="100%" height={H} viewBox={`0 0 ${gen} ${H}`} role="img" aria-label={m.alt} onPointerMove={gez} onPointerDown={gez} onPointerLeave={(e) => e.pointerType === 'mouse' && setSecili(null)}>
          <rect className="g-alan" x={x(N - 0.5)} y="0" width={x(TOPLAM - 1) - x(N - 0.5)} height={H - ALT} />
          {[0, 100, 200, 300].map((v) => (
            <g key={v}><line className="g-cizgi" x1={SOL} x2={gen - SAG} y1={y(v * 1000)} y2={y(v * 1000)} /><text x={SOL - 8} y={y(v * 1000) + 4} textAnchor="end">{v}</text></g>
          ))}
          {yillar.map((q) => <text key={q} x={x((q - TABAN_YIL) * 12)} y={H - 10} textAnchor={q === yillar[0] ? 'start' : 'middle'}>{q}</text>)}
          <polygon className="g-bant" points={yol([[N - 1, GERCEK[N - 1]], ...s.ust.map((v, i) => [N + i, v]), ...s.alt.map((v, i) => [N + i, v]).reverse()])} />
          <polyline className="g-gercek" points={yol(GERCEK.map((v, i) => [i, v]).slice(bas))} />
          <polyline className="g-tahmin" points={yol([[N - 1, GERCEK[N - 1]], ...s.t.map((v, i) => [N + i, v])])} />
          {secili !== null && (
            <g>
              <line className="g-imlec" x1={x(secili)} x2={x(secili)} y1={UST} y2={H - ALT} />
              <circle className={secili < N ? 'g-nokta' : 'g-nokta altin'} cx={x(secili)} cy={y(deger(secili))} r="5.5" />
            </g>
          )}
        </svg>
      </div>

      <div className="kaydir">
        <label htmlFor="konut-ay">{m.kaydir}</label>
        <input id="konut-ay" type="range" min={bas} max={TOPLAM - 1} value={secili ?? N - 1} aria-valuetext={`${f.ay.format(ay(secili ?? N - 1))}: ${f.sayi.format(deger(secili ?? N - 1))}`} onChange={(e) => setSecili(Number(e.target.value))} />
        <output htmlFor="konut-ay">
          {secili === null ? m.ipucu : <><b>{f.ay.format(ay(secili))}</b> {f.sayi.format(deger(secili))} {m.adet} <i>{secili < N ? m.gercek : m.araligi(f.sayi.format(s.alt[secili - N]), f.sayi.format(s.ust[secili - N]))}</i></>}
        </output>
      </div>
      <ul className="lejant"><li className="l-g">{m.gercek}</li><li className="l-t">{m.tahmin}</li><li className="l-b">{m.bant}</li></ul>
    </div>
  );
}
