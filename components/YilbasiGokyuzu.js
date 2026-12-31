'use client';

import { useEffect, useRef } from 'react';
import { DUR, KUTLA, YILBASI, geceYarisi, hareketAz, yilbasiAcik } from '@/lib/yilbasi';

// Sitenin her sayfasında çalışan iki katman:
// 1) içeriğin arkasında yağan kar (tanelerin bir kısmı 0 ve 1), 2) kutlama anında üstte patlayan havai fişekler.

const TAU = Math.PI * 2;
const RENKLER = ['#ffd166', '#ff6257', '#7cc4ff', '#7df0bd', '#ffb3f0', '#fff1c9'];
const RENKLER_ACIK = ['#c98200', '#c62f25', '#1c5ed6', '#14734f', '#a5389a', '#d8560f'];
const rast = (a, b) => a + Math.random() * (b - a);

export default function YilbasiGokyuzu() {
  const karRef = useRef(null);
  const fisekRef = useRef(null);

  useEffect(() => {
    if (!yilbasiAcik()) return undefined;
    const kar = karRef.current, fis = fisekRef.current;
    const k = kar.getContext('2d'), f = fis.getContext('2d');
    const az = hareketAz();
    const acikTema = () => document.documentElement.getAttribute('data-theme') === 'light';
    let w = 0, h = 0, dur = false;

    /* ---------- kar ---------- */
    let taneler = [];
    function olc() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      [kar, fis].forEach((c) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
      const adet = Math.min(150, Math.round((w * h) / 9500));
      taneler = Array.from({ length: adet }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h, d: rast(0.35, 1), faz: Math.random() * TAU,
        harf: i % 7 === 0 ? (Math.random() < 0.5 ? '0' : '1') : null,
      }));
    }
    let ruzgar = 0, ruzgarHedef = 0;
    function karCiz(dt, t) {
      ruzgar += (ruzgarHedef - ruzgar) * Math.min(1, dt * 1.5);
      k.clearRect(0, 0, w, h);
      const renk = acikTema() ? '70,120,98' : '234,246,239';
      for (const n of taneler) {
        n.y += (18 + 46 * n.d) * dt;
        n.x += (Math.sin(t * 0.7 + n.faz) * 12 + ruzgar * 46 * n.d) * dt;
        if (n.y > h + 12) { n.y = -12; n.x = Math.random() * w; }
        if (n.x > w + 12) n.x = -12; else if (n.x < -12) n.x = w + 12;
        k.fillStyle = `rgba(${renk},${0.16 + n.d * 0.44})`;
        if (n.harf) {
          k.font = `500 ${Math.round(9 + n.d * 5)}px "JetBrains Mono", monospace`;
          k.fillText(n.harf, n.x, n.y);
        } else {
          k.beginPath();
          k.arc(n.x, n.y, 0.7 + n.d * 1.7, 0, TAU);
          k.fill();
        }
      }
    }

    /* ---------- havai fişek ---------- */
    let roket = [], parca = [], sira = [], yazi = [];
    const renkSec = () => { const r = acikTema() ? RENKLER_ACIK : RENKLER; return r[(Math.random() * r.length) | 0]; };
    function firlat(x, hy) {
      const hedefY = hy ?? rast(h * 0.12, h * 0.42);
      roket.push({ x: x ?? rast(w * 0.1, w * 0.9), y: h + 10, vy: -Math.sqrt(2 * 420 * (h + 10 - hedefY)), vx: rast(-26, 26), renk: renkSec() });
    }
    function patlat(x, y, renk) {
      const tur = Math.random(), n = w < 700 ? 62 : 105, guc = rast(170, 290) * (w < 700 ? 0.72 : 1), renk2 = renkSec();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + Math.random() * 0.06;
        const v = tur < 0.3 ? guc : tur < 0.6 ? guc * (i % 2 ? 1 : 0.55) : guc * Math.sqrt(Math.random());
        parca.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, o: 1, son: rast(0.42, 0.8) * (tur > 0.85 ? 0.62 : 1), r: i % 2 ? renk : renk2, b: rast(1.3, 2.5), px: x, py: y });
      }
    }
    // "2027" yazısı: gizli bir tuvale yazılır, dolu pikseller parçacıkların hedefi olur.
    function yaziyiKur() {
      const c = document.createElement('canvas');
      c.width = 220; c.height = 80;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.font = '600 82px Georgia, serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(YILBASI.yil), 110, 44);
      const d = g.getImageData(0, 0, 220, 80).data, olcek = Math.min(w * 0.82, 760) / 220, adim = w < 700 ? 4 : 3;
      const cx = w / 2, cy = h * 0.34;
      for (let y = 0; y < 80; y += adim) for (let x = 0; x < 220; x += adim) {
        if (d[(y * 220 + x) * 4 + 3] > 120) yazi.push({ hx: cx + (x - 110) * olcek, hy: cy + (y - 40) * olcek, x: cx, y: cy, t: 0, vx: rast(-30, 30), vy: rast(-20, 10), r: renkSec(), f: Math.random() * TAU });
      }
    }
    let kutlamaBitis = 0, sonFirlat = 0;
    function kutla(buyuk) {
      if (az) return;
      const t = performance.now();
      if (buyuk) {
        kutlamaBitis = t + 22000;
        sira = [[t + 900, yaziyiKur], [t + 12500, yaziyiKur]];
        for (let i = 0; i < 5; i++) firlat(w * (0.14 + i * 0.18));
      } else {
        for (let i = 0; i < 4; i++) sira.push([t + i * 260, () => firlat()]);
      }
      iste();
    }
    function fisekCiz(dt, t) {
      // Her karede eski çizim biraz silinir; fişeklerin kuyruğu bundan oluşur.
      f.globalCompositeOperation = 'destination-out';
      f.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.0009, dt * 1.6)})`;
      f.fillRect(0, 0, w, h);
      f.globalCompositeOperation = acikTema() ? 'source-over' : 'lighter';
      if (t < kutlamaBitis && t - sonFirlat > 430) { sonFirlat = t; firlat(); if (Math.random() < 0.35) firlat(); }
      sira = sira.filter(([an, is]) => { if (t >= an) { is(); return false; } return true; });
      roket = roket.filter((r) => {
        r.vy += 420 * dt; r.x += r.vx * dt; r.y += r.vy * dt;
        f.fillStyle = r.renk; f.globalAlpha = 0.9;
        f.beginPath(); f.arc(r.x, r.y, 2.2, 0, TAU); f.fill();
        if (r.vy > -30) { patlat(r.x, r.y, r.renk); return false; }
        return true;
      });
      f.lineCap = 'round';
      parca = parca.filter((p) => {
        p.o -= dt * p.son;
        if (p.o <= 0) return false;
        const s = Math.pow(0.22, dt);
        p.px = p.x; p.py = p.y;
        p.vx *= s; p.vy = p.vy * s + 58 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        f.globalAlpha = p.o < 0.35 ? p.o * 2.4 * (Math.random() < 0.5 ? 1 : 0.4) : 0.95;
        f.strokeStyle = p.r; f.lineWidth = p.b;
        f.beginPath(); f.moveTo(p.px, p.py); f.lineTo(p.x, p.y); f.stroke();
        return true;
      });
      f.globalCompositeOperation = 'source-over'; // yazının renkleri beyaza yanmasın
      yazi = yazi.filter((p) => {
        p.t += dt;
        if (p.t < 3.4) {
          const e = 1 - Math.pow(1 - Math.min(1, p.t / 0.9), 4);
          p.x = w / 2 + (p.hx - w / 2) * e; p.y = h * 0.34 + (p.hy - h * 0.34) * e;
        } else { p.vy += 90 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
        const o = p.t < 3.4 ? 0.72 + 0.28 * Math.sin(p.t * 9 + p.f) : 1 - (p.t - 3.4) / 1.5;
        if (o <= 0) return false;
        f.globalAlpha = o; f.fillStyle = p.r;
        f.beginPath(); f.arc(p.x, p.y, w < 700 ? 1.9 : 3, 0, TAU); f.fill();
        return true;
      });
      f.globalAlpha = 1;
    }
    const fisekVar = () => roket.length || parca.length || sira.length || yazi.length || performance.now() < kutlamaBitis;

    /* ---------- döngü ---------- */
    let kare = 0, son = 0, temiz = true;
    function dongu(ts) {
      kare = 0;
      const dt = Math.min(0.05, son ? (ts - son) / 1000 : 0.016);
      son = ts;
      if (!dur) karCiz(dt, ts / 1000);
      if (fisekVar()) { fisekCiz(dt, performance.now()); temiz = false; }
      else if (!temiz) { f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, w, h); temiz = true; }
      if (!document.hidden && (!dur || !temiz)) iste();
    }
    function iste() { if (!kare) kare = requestAnimationFrame(dongu); }

    olc();
    if (az) karCiz(0, 0); else iste();

    // Gece yarısı gösterisi; yeni yılın ilk iki gününde gelen ziyaretçiye de bir kez küçük kutlama
    const kalan = geceYarisi() - Date.now();
    let saat = 0;
    if (kalan > 0 && kalan < 86400000 * 2) saat = setTimeout(() => kutla(true), kalan);
    else if (kalan <= 0 && kalan > -86400000 * 2) {
      let gosterildi = false;
      try { gosterildi = !!sessionStorage.getItem('yb'); sessionStorage.setItem('yb', '1'); } catch (e) {}
      if (!gosterildi) saat = setTimeout(() => { sira.push([performance.now(), yaziyiKur]); kutla(false); }, 4200);
    }

    let gen = w;
    const boyut = () => { if (window.innerWidth !== gen || Math.abs(window.innerHeight - h) > 120) { gen = window.innerWidth; olc(); if (az) karCiz(0, 0); } };
    const fare = (e) => { ruzgarHedef = (e.clientX / w - 0.5) * 2; };
    const olay = (e) => kutla(e.detail && e.detail.buyuk);
    const durum = (e) => { dur = e.detail; son = 0; iste(); };
    const sekme = () => { if (!document.hidden && !az) { son = 0; iste(); } };
    window.addEventListener('resize', boyut);
    window.addEventListener('pointermove', fare, { passive: true });
    document.addEventListener(KUTLA, olay);
    document.addEventListener(DUR, durum);
    document.addEventListener('visibilitychange', sekme);
    return () => {
      cancelAnimationFrame(kare);
      clearTimeout(saat);
      window.removeEventListener('resize', boyut);
      window.removeEventListener('pointermove', fare);
      document.removeEventListener(KUTLA, olay);
      document.removeEventListener(DUR, durum);
      document.removeEventListener('visibilitychange', sekme);
    };
  }, []);

  return (
    <>
      <canvas className="yb yb-kar" ref={karRef} aria-hidden="true" />
      <canvas className="yb yb-fisek" ref={fisekRef} aria-hidden="true" />
    </>
  );
}
