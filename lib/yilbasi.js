// Yılbaşı teması ayarları. Temayı elle kapatmak için acik: false yapmak yeterli.
// bitis tarihinden sonra site kendiliğinden normal gece mavisi haline döner.
export const YILBASI = {
  acik: true,
  bitis: '2027-01-15T00:00:00+03:00',
  yil: 2027,
};

// Sayfa çizilmeden önce çalışır (app/layout.js); temanın açık olup olmadığını <html data-yilbasi> ile bildirir.
export const yilbasiBetigi = YILBASI.acik
  ? `if(Date.now()<${Date.parse(YILBASI.bitis)})document.documentElement.setAttribute('data-yilbasi','');`
  : '';

export function yilbasiAcik() {
  return document.documentElement.hasAttribute('data-yilbasi');
}

export function hareketAz() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Ziyaretçinin kendi saatine göre yeni yılın başladığı an.
// Adres sonuna ?gece=1 eklenirse gece yarısı 10 saniye sonraymış gibi davranır (denemek ve göstermek için).
let hedef = null;
export function geceYarisi() {
  if (hedef === null) {
    const deneme = new URLSearchParams(window.location.search).has('gece');
    hedef = deneme ? Date.now() + 10000 : new Date(YILBASI.yil, 0, 1).getTime();
  }
  return hedef;
}

// Bileşenler birbirine bu iki olayla haber verir.
export const KUTLA = 'yb:kutla'; // detail: { buyuk: true } → gece yarısı gösterisi
export const DUR = 'yb:dur'; // detail: true → hareketi durdur, false → sürdür
