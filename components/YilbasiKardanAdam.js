'use client';

import { useEffect, useRef } from 'react';
import { hareketAz, yilbasiAcik } from '@/lib/yilbasi';

// Menüdeki kardan adam: sayfada nereye tıklanırsa oraya kartopu atar. Kendisine tıklanırsa yaylım ateşi açar.
// Kartopları ve izleri sayfa koordinatında durur; böylece sayfa kaydırılınca iz çarptığı yerde kalır.

const SVG = 'http://www.w3.org/2000/svg';
const EN_COK = 14; // aynı anda sayfada durabilecek top/iz sayısı
const rast = (a, b) => a + Math.random() * (b - a);

// Rastgele şekilli kar lekesi: girintili bir daire ve çevresine sıçrayan damlalar
function lekeCiz(boy) {
  const s = document.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', '-50 -50 100 100');
  s.setAttribute('class', 'yb-leke');
  s.style.width = s.style.height = `${boy}px`;
  const n = 17, nokta = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, r = i % 2 ? rast(20, 25) : rast(25, 34);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  const orta = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${orta(nokta[n - 1], nokta[0])}`;
  nokta.forEach((p, i) => { d += `Q${p} ${orta(p, nokta[(i + 1) % n])}`; });
  let ic = `<path d="${d}Z" fill="#fff"/><path d="${d}Z" fill="#b9d3e6" opacity=".45" transform="translate(3 4) scale(.62)"/><path d="${d}Z" fill="#fff" transform="scale(.5)"/>`;
  for (let i = 0; i < 9; i++) {
    const a = rast(0, Math.PI * 2), r = rast(33, 46);
    ic += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${rast(1.4, 3.8).toFixed(1)}" fill="#fff"/>`;
  }
  s.innerHTML = ic;
  return s;
}

export default function YilbasiKardanAdam() {
  const adam = useRef(null);

  useEffect(() => {
    if (!yilbasiAcik() || hareketAz()) return undefined;
    const el = adam.current;
    // Topların katmanı menünün içinde kalırsa orada kesilir; bu yüzden doğrudan sayfanın köküne eklenir.
    const kap = document.createElement('div');
    kap.className = 'yb yb-topalan';
    kap.setAttribute('aria-hidden', 'true');
    document.body.append(kap);
    const kol = el.querySelector('.ka-kol'), govde = el.querySelector('.ka-govde'), elTopu = el.querySelector('.ka-top'), gozler = el.querySelector('.ka-goz');
    const saatler = new Set();
    const sonra = (is, ms) => { const t = setTimeout(() => { saatler.delete(t); is(); }, ms); saatler.add(t); };

    function carp(x, y, hedef) {
      const leke = lekeCiz(rast(62, 86));
      leke.style.left = `${x}px`; leke.style.top = `${y}px`;
      kap.append(leke);
      const don = `rotate(${rast(0, 360)}deg)`;
      leke.animate([
        { transform: `translate(-50%,-50%) ${don} scale(.25)`, opacity: 1, offset: 0 },
        { transform: `translate(-50%,-50%) ${don} scale(1.1)`, opacity: 1, offset: 0.05 },
        { transform: `translate(-50%,-50%) ${don} scale(1)`, opacity: 1, offset: 0.09 },
        { transform: `translate(-50%,-50%) ${don} scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(-50%,-10%) ${don} scale(.86)`, opacity: 0, offset: 1 },
      ], { duration: 2600, easing: 'ease-out' }).onfinish = () => leke.remove();
      for (let i = 0; i < 9; i++) {
        const k = document.createElement('i'), a = rast(0, Math.PI * 2), g = rast(26, 78), b = rast(3, 8);
        k.className = 'yb-kirinti';
        k.style.cssText = `left:${x}px;top:${y}px;width:${b}px;height:${b}px`;
        kap.append(k);
        k.animate([
          { transform: 'translate(-50%,-50%)', opacity: 1 },
          { transform: `translate(${Math.cos(a) * g}px,${Math.sin(a) * g - 16}px)`, opacity: 1, offset: 0.45 },
          { transform: `translate(${Math.cos(a) * g * 1.25}px,${Math.sin(a) * g + 60}px)`, opacity: 0 },
        ], { duration: rast(520, 840), easing: 'cubic-bezier(.2,.7,.5,1)' }).onfinish = () => k.remove();
      }
      // Vurulan kart ya da düğme hafifçe sarsılır (üzerindeki başka dönüşümü bozmadan)
      const sarsilan = hedef && hedef.closest('.card, .kkart, .btn, .brand, .stats');
      if (sarsilan) sarsilan.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(3px,3px) rotate(.3deg)' }, { transform: 'translate(-2px,-1px)' }, { transform: 'translate(0,0)' }], { duration: 260, composite: 'add' });
    }

    function at(cx, cy, hedef) {
      if (kap.childElementCount > EN_COK * 6) return;
      kol.getAnimations().forEach((a) => a.cancel());
      kol.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-62deg)', offset: 0.28 }, { transform: 'rotate(58deg)', offset: 0.55 }, { transform: 'rotate(0)' }], { duration: 460, easing: 'ease-in-out' });
      govde.animate([{ transform: 'none' }, { transform: 'rotate(-5deg) scaleY(.95)', offset: 0.28 }, { transform: 'rotate(7deg) scaleY(1.04)', offset: 0.55 }, { transform: 'none' }], { duration: 460 });
      elTopu.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1)', offset: 0.17 }, { opacity: 0, transform: 'scale(0)', offset: 0.18 }, { opacity: 0, transform: 'scale(0)', offset: 0.6 }, { opacity: 1, transform: 'scale(1)' }], { duration: 1100 });
      sonra(() => {
        const r = el.getBoundingClientRect(), k = kap.getBoundingClientRect();
        const x0 = r.right - 6 - k.left, y0 = r.top + 14 - k.top, x1 = cx - k.left, y1 = cy - k.top;
        const uzak = Math.hypot(x1 - x0, y1 - y0), sure = Math.min(820, 300 + uzak * 0.55), yay = Math.min(150, 24 + uzak * 0.2);
        const top = document.createElement('i');
        top.className = 'yb-kartopu';
        kap.append(top);
        const adim = 18, kare = [];
        for (let i = 0; i <= adim; i++) {
          const t = i / adim;
          // atış eğrisi: düz yol + yukarı doğru parabol; ortada izleyiciye yaklaşıp büyür
          kare.push({ transform: `translate(${x0 + (x1 - x0) * t}px,${y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * yay}px) translate(-50%,-50%) scale(${0.45 + t * 0.55 + Math.sin(Math.PI * t) * 0.4}) rotate(${t * 540}deg)` });
        }
        top.animate(kare, { duration: sure, easing: 'linear' }).onfinish = () => { top.remove(); carp(x1, y1, hedef); };
      }, 190);
    }

    let basis = null;
    const bas = (e) => { basis = [e.clientX, e.clientY]; };
    function tikla(e) {
      if (el.contains(e.target)) {
        govde.animate([{ transform: 'none' }, { transform: 'translateY(-7px) rotate(-6deg)' }, { transform: 'none' }], { duration: 380 });
        for (let i = 0; i < 7; i++) sonra(() => at(rast(0.08, 0.92) * window.innerWidth, rast(0.2, 0.9) * window.innerHeight, null), i * 170);
        return;
      }
      if (e.detail === 0) return; // klavyeyle basılan düğmeler
      if (basis && Math.hypot(e.clientX - basis[0], e.clientY - basis[1]) > 8) return; // ağacı çevirmek gibi sürüklemeler
      if (e.target.closest('input, textarea, select, label')) return; // form doldururken rahatsız etmesin
      at(e.clientX, e.clientY, e.target);
    }
    const bak = (e) => {
      const r = el.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - 18, e.clientX - r.left - r.width / 2);
      gozler.style.transform = `translate(${(Math.cos(a) * 1.1).toFixed(2)}px,${(Math.sin(a) * 1.1).toFixed(2)}px)`;
    };
    document.addEventListener('pointerdown', bas, { passive: true });
    document.addEventListener('click', tikla);
    window.addEventListener('pointermove', bak, { passive: true });
    return () => {
      saatler.forEach(clearTimeout);
      kap.remove();
      document.removeEventListener('pointerdown', bas);
      document.removeEventListener('click', tikla);
      window.removeEventListener('pointermove', bak);
    };
  }, []);

  return (
    <button type="button" className="yb yb-kardan" ref={adam} aria-label="Kardan adam: kartopu yağdır" data-i-attr="aria-label:yb.kardan">
        <svg viewBox="0 0 64 72" aria-hidden="true">
          <defs>
            <radialGradient id="ka-kar" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#eaf3fa" /><stop offset="1" stopColor="#a9c4d8" /></radialGradient>
          </defs>
          <ellipse cx="32" cy="69" rx="17" ry="2.5" fill="#000" opacity=".28" />
          <g className="ka-govde">
            <path d="M17 47L6 40M9.5 42L5 45M9.5 42L9 36" stroke="#9a6a42" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="32" cy="52" r="16.5" fill="url(#ka-kar)" />
            <circle cx="32" cy="50" r="1.5" fill="#26343d" /><circle cx="32" cy="57" r="1.5" fill="#26343d" />
            <circle cx="32" cy="27" r="13" fill="url(#ka-kar)" />
            <path d="M20.5 36Q32 43.5 43.5 36L44.5 40.500Q32 48 19.5 40.500z" fill="#e5484d" /><path d="M24 42L20.5 53 26.5 54.5 29 43.500z" fill="#c8372d" /><path d="M21.3 50.500L27.2 52" stroke="#ffd166" strokeWidth="1.6" />
            <path d="M18.5 21Q19 6.5 32 6.500T45.5 21z" fill="#1f8a5e" /><path d="M25 8.500L23.5 20M32 6.500V20M39 8.500L40.5 20" stroke="#17694a" strokeWidth="1.5" /><rect x="17" y="17.5" width="30" height="5.5" rx="2.75" fill="#ffd166" /><circle cx="32" cy="5" r="4" fill="#fff" />
            <g className="ka-goz" fill="#1c2830"><circle cx="26.5" cy="27.5" r="1.7" /><circle cx="37.5" cy="27.5" r="1.7" /></g>
            <g fill="rgba(255,255,255,.22)" stroke="#6b4226" strokeWidth="1.4"><rect x="21.5" y="24" width="9.5" height="7" rx="2" /><rect x="33" y="24" width="9.5" height="7" rx="2" /><path d="M31 26.500H33" /></g>
            <path d="M31.5 29.500L42 32.3 31.5 33.500z" fill="#ff9233" />
            <path d="M26 35Q29.5 37.5 34 36.5" stroke="#26343d" strokeWidth="1.3" strokeLinecap="round" fill="none" />
            <g className="ka-kol"><path d="M46.5 47L56.5 36M53.5 39.300L58.5 40" stroke="#9a6a42" strokeWidth="2.2" strokeLinecap="round" fill="none" /><circle className="ka-top" cx="58" cy="33" r="4.6" fill="url(#ka-kar)" /></g>
          </g>
        </svg>
    </button>
  );
}
