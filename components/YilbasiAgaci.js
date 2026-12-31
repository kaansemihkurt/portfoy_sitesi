'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PROJELER } from '@/lib/projeler';
import { DUR, KUTLA, hareketAz, yilbasiAcik } from '@/lib/yilbasi';
import { useCeviri } from './useCeviri';

// 3 boyutlu veri ağacı. Hazır kütüphane yok: her nokta (x, y, z) olarak tutulur,
// her karede döndürülür ve ekrana izdüşürülür. Süsler projelerdir ve gerçek bağlantılardır.

const TAU = Math.PI * 2;
const ALTIN_ACI = Math.PI * (3 - Math.sqrt(5)); // süsleri çevreye eşit dağıtır
const EGIM = 0.2; // ağaca hafif yukarıdan bakış
const TASMA = 70; // yilbasi.css'teki tuval taşmasıyla aynı (px)
const ODAK = 4.6; // perspektif gücü (büyüdükçe düzleşir)

const RENK = {
  koyu: {
    igne: ['#1f9d6b', '#2fc587', '#0f7a52', '#7df0bd'],
    isik: ['#ffd166', '#ff6257', '#7cc4ff', '#fff1c9'],
    cizgi: '79,214,158', halka: '255,209,102', govde: '#b9793f', yildiz: '#ffd98a',
  },
  acik: {
    igne: ['#1d7a56', '#2c9a6d', '#0f5c3f', '#3aa97b'],
    isik: ['#d98a00', '#c62f25', '#1c5ed6', '#e06a1b'],
    cizgi: '24,110,76', halka: '163,38,29', govde: '#8a5423', yildiz: '#e39a00',
  },
};
const KATEGORI_RENK = { veri: '#ff6257', guvenlik: '#7cc4ff', yazilim: '#ffd166' };

const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const yumusak = (v) => { const t = sinirla(v, 0, 1); return t * t * (3 - 2 * t); };
const cikis = (v) => 1 - Math.pow(1 - sinirla(v, 0, 1), 3);
const zipla = (v) => { const t = sinirla(v, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };

// Kat kat dalları olan çam silueti: t = 0 tepe, 1 en alt.
function yaricap(t) {
  const kat = (t * 5) % 1;
  return 0.03 + 0.84 * t * (0.74 + 0.26 * kat);
}

function noktaResmi(renk, sert) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, sert ? renk : '#ffffff');
  gr.addColorStop(sert ? 0.45 : 0.16, renk);
  gr.addColorStop(sert ? 0.6 : 0.42, `${renk}${sert ? '44' : '55'}`);
  gr.addColorStop(1, `${renk}00`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 32, 32);
  return c;
}

function topResmi(renk) {
  const c = document.createElement('canvas');
  c.width = c.height = 96;
  const g = c.getContext('2d');
  g.beginPath();
  g.arc(48, 48, 44, 0, TAU);
  g.fillStyle = renk;
  g.fill();
  const golge = g.createRadialGradient(36, 32, 8, 48, 48, 46);
  golge.addColorStop(0, 'rgba(255,255,255,.55)');
  golge.addColorStop(0.35, 'rgba(255,255,255,0)');
  golge.addColorStop(0.62, 'rgba(0,0,0,0)');
  golge.addColorStop(1, 'rgba(0,0,0,.5)');
  g.fillStyle = golge;
  g.fill();
  g.beginPath();
  g.ellipse(33, 27, 9, 5.5, -0.7, 0, TAU);
  g.fillStyle = 'rgba(255,255,255,.85)';
  g.fill();
  return c;
}

function agaciKur(kucuk) {
  const noktalar = [];
  const ekle = (x, y, z, tur, renk, boy, faz) => {
    // Açılışta her nokta dağınık bir buluttan gelir: "dağınık veri düzenlenince ağaç olur".
    const a = Math.random() * TAU, r = 1.3 + Math.random() * 1.5;
    noktalar.push({
      x, y, z, tur, renk, boy, faz,
      bx: Math.cos(a) * r, by: (Math.random() - 0.5) * 3, bz: Math.sin(a) * r,
      gec: (1 - (y + 1) / 2) * 0.9 + Math.random() * 0.35,
    });
  };
  const igneSayisi = kucuk ? 620 : 1150;
  for (let i = 0; i < igneSayisi; i++) {
    const t = Math.sqrt((i + 0.5) / igneSayisi);
    const a = i * ALTIN_ACI;
    const r = yaricap(t) * (0.55 + 0.45 * Math.sqrt(Math.random()));
    ekle(Math.cos(a) * r, -1 + 2 * t + (Math.random() - 0.5) * 0.04, Math.sin(a) * r, 0, i % 11 === 0 ? 3 : i % 3, 0.7 + Math.random() * 0.8, Math.random() * TAU);
  }
  // Ağaca sarılan ışık dizisi (sarmal)
  const isikSayisi = kucuk ? 120 : 190;
  for (let i = 0; i < isikSayisi; i++) {
    const t = 0.05 + 0.95 * Math.pow(i / isikSayisi, 0.72);
    const a = t * TAU * 5.5;
    const r = 0.05 + 0.87 * t;
    ekle(Math.cos(a) * r, -1 + 2 * t + 0.03, Math.sin(a) * r, 1, i % 4, 1.5, i * 0.22);
  }
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * TAU;
    ekle(Math.cos(a) * 0.075, 1 + Math.random() * 0.24, Math.sin(a) * 0.075, 2, 0, 1.3, 0);
  }

  // Ağ grafiği: halkalardaki düğümler ve aralarındaki bağlantılar
  const dugum = [{ x: 0, y: -1, z: 0 }];
  const kenar = [];
  let onceki = [0];
  [3, 5, 7, 9, 11].forEach((n, k) => {
    const t = (k + 1) / 5.05, r = 0.03 + 0.8 * t, halka = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + k * 0.5;
      halka.push(dugum.push({ x: Math.cos(a) * r, y: -1 + 2 * t, z: Math.sin(a) * r }) - 1);
    }
    halka.forEach((d, i) => {
      kenar.push([d, halka[(i + 1) % n]]);
      const yakin = [...onceki].sort((p, q) => uzak(dugum[p], dugum[d]) - uzak(dugum[q], dugum[d]));
      yakin.slice(0, 2).forEach((p) => kenar.push([p, d]));
    });
    onceki = halka;
  });

  const sus = PROJELER.map((p, i) => {
    const t = 0.24 + (i / (PROJELER.length - 1)) * 0.7;
    const a = i * ALTIN_ACI + 0.9, r = 0.06 + 0.86 * t;
    return { x: Math.cos(a) * r, y: -1 + 2 * t, z: Math.sin(a) * r, aci: a, renk: KATEGORI_RENK[p.kat] };
  });

  const hediye = [
    [0.62, 0.3, 0.2, 0.24, '#c8372d', '#ffd166'], [0.74, 1.5, 0.17, 0.36, '#1c6fb8', '#eaf6ef'],
    [0.6, 2.7, 0.21, 0.19, '#e0a32e', '#8f1d16'], [0.76, 3.8, 0.17, 0.31, '#187a56', '#ffd166'], [0.64, 5.1, 0.2, 0.26, '#8a4fc4', '#ffe9b8'],
  ].map(([r, a, en, boy, renk, kurdele]) => ({ x: Math.cos(a) * r, z: Math.sin(a) * r, a, en: en / 2, boy, renk, kurdele }));

  return { noktalar, dugum, kenar, sus, hediye };
}
function uzak(a, b) { return (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2; }

export default function YilbasiAgaci() {
  const kutu = useRef(null);
  const tuval = useRef(null);
  const yildizBtn = useRef(null);
  const baglar = useRef([]);
  const [durdu, setDurdu] = useState(false);
  const cev = useCeviri();

  useEffect(() => {
    if (!yilbasiAcik()) return undefined;
    const el = kutu.current, cv = tuval.current, g = cv.getContext('2d');
    const az = hareketAz();
    const agac = agaciKur(window.innerWidth < 760);
    const toplar = agac.sus.map((s) => topResmi(s.renk));
    let palet, igneR, isikR, govdeR, yildizR, acikTema;
    function boya() {
      acikTema = document.documentElement.getAttribute('data-theme') === 'light';
      palet = acikTema ? RENK.acik : RENK.koyu;
      igneR = palet.igne.map((r) => noktaResmi(r, true));
      isikR = palet.isik.map((r) => noktaResmi(r, acikTema));
      govdeR = noktaResmi(palet.govde, true);
      yildizR = noktaResmi(palet.yildiz, false);
    }
    boya();

    let w = 0, h = 0, S = 1, ox = 0, oy = 0;
    function olc() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight; // tuval yıldızın ışığı kesilmesin diye kutudan TASMA kadar yukarı taşar
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const alan = h - TASMA - 48; // altta ipucu yazısına yer kalır
      S = Math.min(w / 2.05, alan / 2.8);
      ox = w / 2; oy = TASMA + S * 1.3;
    }

    let aci = 0.4, hiz = 0.24, hedefAci = null, egim = EGIM, egimHedef = EGIM;
    let ca = 1, sa = 0, ce = 1, se = 0;
    const P = { x: 0, y: 0, z: 0, k: 1 };
    function iz(x, y, z) {
      const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
      const y2 = y * ce - z1 * se, z2 = z1 * ce + y * se; // yukarıdan bakış: uzaktaki nokta ekranda yukarıda
      const k = ODAK / (ODAK + z2);
      P.x = ox + x1 * k * S; P.y = oy + y2 * k * S; P.z = z2; P.k = k;
      return P;
    }

    let zaman = az ? 20 : 0; // animasyonun kaç saniyedir oynadığı
    const atim = Array.from({ length: 16 }, () => ({ k: (Math.random() * agac.kenar.length) | 0, t: Math.random(), h: 0.5 + Math.random() * 0.8 }));
    const kivilcim = [];
    let yildizYandi = az;

    function hediyeCiz(hd) {
      const buyu = zipla((zaman - 2.1) / 0.8);
      if (zaman < 2.1) return;
      const taban = 1.24, ust = taban - hd.boy * buyu, kose = [];
      for (let i = 0; i < 4; i++) {
        const a = hd.a + Math.PI / 4 + (i * Math.PI) / 2, r = hd.en * 1.414;
        const x = hd.x + Math.cos(a) * r, z = hd.z + Math.sin(a) * r;
        const alt = { ...iz(x, taban, z) }, tepe = { ...iz(x, ust, z) };
        kose.push([alt, tepe]);
      }
      const yuz = [0, 1, 2, 3].map((i) => ({ i, z: kose[i][0].z + kose[(i + 1) % 4][0].z })).sort((p, q) => q.z - p.z).slice(2);
      const orta = (p, q, o) => ({ x: p.x + (q.x - p.x) * o, y: p.y + (q.y - p.y) * o });
      const dolgu = (n, renk) => { g.beginPath(); n.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); g.fillStyle = renk; g.fill(); };
      yuz.forEach(({ i }, s) => {
        const [a0, t0] = kose[i], [a1, t1] = kose[(i + 1) % 4];
        dolgu([a0, a1, t1, t0], hd.renk);
        dolgu([orta(a0, a1, 0.4), orta(a0, a1, 0.6), orta(t0, t1, 0.6), orta(t0, t1, 0.4)], hd.kurdele);
        dolgu([a0, a1, t1, t0], s ? 'rgba(0,0,0,.12)' : 'rgba(0,0,0,.36)');
      });
      const u = kose.map((k) => k[1]);
      dolgu(u, hd.renk);
      dolgu([orta(u[0], u[1], 0.4), orta(u[0], u[1], 0.6), orta(u[3], u[2], 0.6), orta(u[3], u[2], 0.4)], hd.kurdele);
      dolgu([orta(u[1], u[2], 0.4), orta(u[1], u[2], 0.6), orta(u[0], u[3], 0.6), orta(u[0], u[3], 0.4)], hd.kurdele);
      dolgu(u, 'rgba(255,255,255,.14)');
      const m = orta(u[0], u[2], 0.5), b = hd.en * S * 0.42;
      g.fillStyle = hd.kurdele;
      [-1, 1].forEach((y) => { g.beginPath(); g.ellipse(m.x + y * b * 0.8, m.y - b * 0.45, b * 0.85, b * 0.42, y * -0.5, 0, TAU); g.fill(); });
    }

    function yildizCiz() {
      const p = { ...iz(0, -1.1, 0) };
      const btn = yildizBtn.current;
      if (btn) btn.style.transform = `translate(${p.x - 24}px, ${p.y - 24 - TASMA}px)`;
      const guc = az ? 1 : zipla((zaman - 2.6) / 0.6);
      if (zaman < 2.6) return;
      const nabiz = 1 + Math.sin(zaman * 2.4) * 0.06;
      const R = S * 0.13 * guc * nabiz;
      g.globalCompositeOperation = acikTema ? 'source-over' : 'lighter';
      g.globalAlpha = acikTema ? 0.35 : 0.9;
      g.drawImage(yildizR, p.x - R * 4.2, p.y - R * 4.2, R * 8.4, R * 8.4);
      // dönen ışık huzmeleri
      g.globalAlpha = acikTema ? 0.16 : 0.2;
      g.fillStyle = palet.yildiz;
      for (let i = 0; i < 8; i++) {
        const a = zaman * 0.22 + (i / 8) * TAU, L = R * (i % 2 ? 4.6 : 3.2);
        g.beginPath();
        g.moveTo(p.x, p.y);
        g.lineTo(p.x + Math.cos(a - 0.05) * L, p.y + Math.sin(a - 0.05) * L);
        g.lineTo(p.x + Math.cos(a + 0.05) * L, p.y + Math.sin(a + 0.05) * L);
        g.fill();
      }
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
      const en = Math.cos(zaman * 0.9) * 0.22 + 0.78; // kendi ekseninde hafif döner
      for (let i = 0; i < 10; i++) {
        const nokta = (j) => { const a = -Math.PI / 2 + (j / 10) * TAU, r = j % 2 ? R * 0.44 : R; return [p.x + Math.cos(a) * r * en, p.y + Math.sin(a) * r]; };
        g.beginPath();
        g.moveTo(p.x, p.y);
        g.lineTo(...nokta(i));
        g.lineTo(...nokta(i + 1));
        g.fillStyle = i % 2 ? '#f0a92b' : '#ffe7a6';
        g.fill();
      }
      if (!yildizYandi) {
        yildizYandi = true;
        for (let i = 0; i < 54; i++) {
          const a = Math.random() * TAU, v = 40 + Math.random() * 190;
          kivilcim.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, o: 1, r: i % 4 });
        }
      }
    }

    function ciz(dt) {
      if (w < 40 || h < 200) return; // sayfadan çıkılırken kutu bir an sıfır boyutlu olur
      ca = Math.cos(aci); sa = Math.sin(aci); ce = Math.cos(egim); se = Math.sin(egim);
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
      g.clearRect(0, 0, w, h);

      // zemindeki veri halkaları
      const yer = iz(0, 1.24, 0), yx = yer.x, yy = yer.y;
      g.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) {
        const f = (zaman * 0.16 + i / 4) % 1, r = (0.25 + f * 0.95) * S;
        g.strokeStyle = `rgba(${palet.halka},${(1 - f) * 0.4 * yumusak(zaman / 2)})`;
        g.beginPath();
        g.ellipse(yx, yy, r, r * Math.sin(egim) * 1.05, 0, 0, TAU);
        g.stroke();
      }

      const hediyeler = agac.hediye.map((hd) => ({ hd, z: -hd.x * sa + hd.z * ca })).sort((p, q) => q.z - p.z);
      hediyeler.filter((q) => q.z > 0).forEach((q) => hediyeCiz(q.hd));

      const susler = agac.sus.map((s, i) => ({ ...iz(s.x, s.y, s.z), i }));
      const susCiz = (s) => {
        const b = az ? 1 : zipla((zaman - 1.7 - s.i * 0.13) / 0.55);
        if (zaman < 1.7 + s.i * 0.13) return;
        const secili = baglar.current[s.i]?.matches(':hover, :focus-visible');
        const R = S * (secili ? 0.088 : 0.07) * s.k * b;
        g.globalCompositeOperation = acikTema ? 'source-over' : 'lighter';
        g.globalAlpha = (secili ? 0.95 : 0.5) * (acikTema ? 0.4 : 1);
        const parla = isikR[agac.sus[s.i].renk === '#ff6257' ? 1 : agac.sus[s.i].renk === '#7cc4ff' ? 2 : 0];
        g.drawImage(parla, s.x - R * 3, s.y - R * 3, R * 6, R * 6);
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = s.z > 0.25 ? 0.55 : 1;
        g.drawImage(toplar[s.i], s.x - R, s.y - R, R * 2, R * 2);
        g.globalAlpha = 1;
      };
      susler.filter((s) => s.z > 0).forEach(susCiz);

      // ağ bağlantıları: uzaktakiler soluk
      const belir = yumusak((zaman - 1.1) / 1.2);
      if (belir > 0) {
        const d = agac.dugum.map((n) => ({ ...iz(n.x, n.y, n.z) }));
        const yol = [new Path2D(), new Path2D(), new Path2D()];
        agac.kenar.forEach(([a, b]) => {
          const z = (d[a].z + d[b].z) / 2, s = z > 0.25 ? 0 : z > -0.2 ? 1 : 2;
          yol[s].moveTo(d[a].x, d[a].y);
          yol[s].lineTo(d[b].x, d[b].y);
        });
        yol.forEach((y, s) => { g.lineWidth = 0.8 + s * 0.25; g.strokeStyle = `rgba(${palet.cizgi},${[0.13, 0.26, 0.48][s] * belir})`; g.stroke(y); });
      }

      g.globalCompositeOperation = acikTema ? 'source-over' : 'lighter';
      // aşağıdan yukarı çıkan tarama ışığı
      const tarama = 1.3 - ((zaman * 0.42) % 3.2);
      for (const n of agac.noktalar) {
        let x = n.x, y = n.y, z = n.z;
        if (zaman < 3) {
          const e = cikis((zaman - n.gec) / 1.5);
          x = n.bx + (x - n.bx) * e; y = n.by + (y - n.by) * e; z = n.bz + (z - n.bz) * e;
        }
        const p = iz(x, y, z);
        const on = sinirla(0.62 - p.z * 0.5, 0.16, 1);
        const isik = Math.max(0, 1 - Math.abs(y - tarama) * 7);
        let boy, alfa, res;
        if (n.tur === 1) {
          const y0 = 0.5 + 0.5 * Math.sin(zaman * 3.1 - n.faz * 2.1);
          boy = (4.6 + y0 * 4.4 + isik * 4) * n.boy; alfa = on * (0.45 + 0.55 * y0); res = isikR[n.renk];
        } else if (n.tur === 2) {
          boy = 6 * n.boy; alfa = on; res = govdeR;
        } else {
          boy = (3.6 + isik * 4) * n.boy; alfa = on * (0.62 + 0.26 * Math.sin(zaman * 1.3 + n.faz) + isik * 0.4); res = igneR[n.renk];
        }
        boy *= p.k * (S / 200);
        g.globalAlpha = sinirla(alfa * Math.min(1, 0.25 + zaman), 0, 1);
        g.drawImage(res, p.x - boy, p.y - boy, boy * 2, boy * 2);
      }

      // bağlantılarda akan veri paketleri
      if (belir > 0.5) {
        for (const a of atim) {
          a.t += dt * a.h;
          if (a.t > 1) { a.t = 0; a.k = (Math.random() * agac.kenar.length) | 0; }
          const [i, j] = agac.kenar[a.k], n = agac.dugum[i], m = agac.dugum[j];
          for (let q = 0; q < 5; q++) {
            const t = a.t - q * 0.05;
            if (t < 0) break;
            const p = iz(n.x + (m.x - n.x) * t, n.y + (m.y - n.y) * t, n.z + (m.z - n.z) * t);
            const b = (7 - q) * p.k * (S / 200);
            g.globalAlpha = sinirla(0.8 - p.z * 0.5, 0.15, 1) * (1 - q * 0.18);
            g.drawImage(isikR[3], p.x - b, p.y - b, b * 2, b * 2);
          }
        }
      }
      yildizCiz();

      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
      susler.filter((s) => s.z <= 0).sort((p, q) => q.z - p.z).forEach(susCiz);
      hediyeler.filter((q) => q.z <= 0).forEach((q) => hediyeCiz(q.hd));

      for (let i = kivilcim.length - 1; i >= 0; i--) {
        const k = kivilcim[i];
        k.x += k.vx * dt; k.y += k.vy * dt; k.vx *= 0.96; k.vy = k.vy * 0.96 + 90 * dt; k.o -= dt * 0.8;
        if (k.o <= 0) { kivilcim.splice(i, 1); continue; }
        g.globalAlpha = k.o;
        g.drawImage(isikR[k.r], k.x - 6, k.y - 6, 12, 12);
      }
      g.globalAlpha = 1;

      // HTML bağlantılarını süslerin üstüne taşı; arkada kalanların yazısı söner
      susler.forEach((s) => {
        const a = baglar.current[s.i];
        if (!a) return;
        const gorunur = (1 - yumusak((s.z + 0.12) / 0.4)) * yumusak((zaman - 2 - s.i * 0.13) / 0.5);
        const yari = a.offsetWidth / 2;
        a.style.transform = `translate(${sinirla(s.x - yari, 0, Math.max(0, w - yari * 2))}px, ${s.y - 16 - TASMA}px)`;
        a.style.setProperty('--gor', a.matches(':focus-visible') ? 1 : gorunur.toFixed(3));
        a.style.pointerEvents = gorunur > 0.4 ? 'auto' : 'none';
        a.style.zIndex = s.z < 0 ? 3 : 1;
      });
    }

    let kare = 0, son = 0, gorunen = true, dur = false, surukle = null;
    const hareketli = () => !az && !dur && gorunen && !document.hidden;
    function dongu(ts) {
      kare = 0;
      const dt = Math.min(0.05, son ? (ts - son) / 1000 : 0.016);
      son = ts;
      if (!dur) zaman += dt;
      const uzerinde = el.querySelector('.yb-sus:hover, .yb-sus:focus-visible');
      if (hedefAci !== null) {
        const fark = Math.atan2(Math.sin(hedefAci - aci), Math.cos(hedefAci - aci));
        aci += fark * Math.min(1, dt * 5);
        if (Math.abs(fark) < 0.01) hedefAci = null;
      } else if (!surukle) {
        const istenen = uzerinde ? 0 : 0.24;
        hiz += (istenen - hiz) * Math.min(1, dt * (uzerinde ? 9 : 1.6));
        aci += hiz * dt;
      }
      egim += (egimHedef - egim) * Math.min(1, dt * 4);
      ciz(dt);
      if (hareketli() || hedefAci !== null || surukle) iste();
    }
    function iste() { if (!kare) kare = requestAnimationFrame(dongu); }
    function uyan() { son = 0; iste(); }
    function tekKare() { if (!kare) ciz(0); }

    const bas = (e) => { surukle = { x: e.clientX, t: performance.now() }; hedefAci = null; cv.setPointerCapture(e.pointerId); uyan(); };
    const kay = (e) => {
      if (!surukle) {
        if (e.pointerType === 'mouse') { const r = el.getBoundingClientRect(); egimHedef = EGIM + ((e.clientY - r.top) / r.height - 0.5) * 0.24; }
        return;
      }
      const dx = e.clientX - surukle.x, t = performance.now();
      aci -= dx * 0.009;
      hiz = sinirla((-dx * 0.009) / Math.max(0.008, (t - surukle.t) / 1000), -5, 5);
      surukle = { x: e.clientX, t };
    };
    const birak = () => { surukle = null; };
    // Klavyeyle gezilirken seçilen süs öne döner
    const odaklan = (e) => {
      const i = baglar.current.indexOf(e.target.closest('.yb-sus'));
      if (i < 0 || !e.target.matches(':focus-visible')) return;
      hedefAci = onAci(agac.sus[i]);
      if (az) { aci = hedefAci; hedefAci = null; ciz(0); } else uyan();
    };
    const durum = (e) => { dur = e.detail; uyan(); };

    olc();
    const ro = new ResizeObserver(() => { olc(); tekKare(); });
    ro.observe(el);
    const io = new IntersectionObserver(([k]) => { gorunen = k.isIntersecting; if (gorunen) uyan(); });
    io.observe(el);
    const mo = new MutationObserver(() => { boya(); tekKare(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const sekme = () => { if (!document.hidden) uyan(); };
    document.addEventListener('visibilitychange', sekme);
    document.addEventListener(DUR, durum);
    cv.addEventListener('pointerdown', bas);
    cv.addEventListener('pointermove', kay);
    cv.addEventListener('pointerup', birak);
    cv.addEventListener('pointercancel', birak);
    el.addEventListener('focusin', odaklan);
    if (az) ciz(0); else iste();

    return () => {
      // başka sayfaya geçilince durdurma kalkar (düğme yalnızca ana sayfada)
      document.documentElement.removeAttribute('data-yb-dur');
      document.removeEventListener(DUR, durum);
      document.dispatchEvent(new CustomEvent(DUR, { detail: false }));
      cancelAnimationFrame(kare);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', sekme);
      cv.removeEventListener('pointerdown', bas);
      cv.removeEventListener('pointermove', kay);
      cv.removeEventListener('pointerup', birak);
      cv.removeEventListener('pointercancel', birak);
      el.removeEventListener('focusin', odaklan);
    };
  }, []);

  function durdur() {
    const yeni = !durdu;
    setDurdu(yeni);
    document.documentElement.toggleAttribute('data-yb-dur', yeni); // CSS animasyonları da durur
    document.dispatchEvent(new CustomEvent(DUR, { detail: yeni }));
  }

  return (
    <div className="yb yb-agac" ref={kutu} role="group" aria-label="Süsleri projelerim olan yılbaşı ağacı" data-i-attr="aria-label:yb.agac">
      <canvas ref={tuval} aria-hidden="true" />
      <button type="button" className="yb-yildiz" ref={yildizBtn} aria-label="Havai fişek patlat" data-i-attr="aria-label:yb.fisek"
        onClick={() => document.dispatchEvent(new CustomEvent(KUTLA, { detail: { buyuk: false } }))} />
      {PROJELER.map((p, i) => (
        <Link key={p.slug} href={`/projeler/${p.slug}`} className="yb-sus" ref={(a) => { baglar.current[i] = a; }}>
          <span className="yb-top" aria-hidden="true" />
          <span className="yb-ad"><b data-i={`yb.p.${p.slug}`}>{cev(`yb.p.${p.slug}`)}</b>{p.araclar.length > 0 && <small>{p.araclar.join(' · ')}</small>}</span>
        </Link>
      ))}
      <button type="button" className="yb-dur" onClick={durdur} aria-label={cev(durdu ? 'yb.oynat' : 'yb.dur')}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{durdu ? <path d="M8 5l12 7-12 7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}</svg>
      </button>
      <p className="yb-ipucu" data-i="yb.ipucu">Süsler projelerim. Sürükleyip çevir, yıldıza dokun.</p>
    </div>
  );
}

// Bir süsü öne (izleyiciye en yakın noktaya) getiren dönüş açısı: z1 = -x·sin + z·cos en küçük olmalı.
function onAci(s) {
  return Math.atan2(s.x, -s.z);
}
