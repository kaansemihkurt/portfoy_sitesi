// Projeler sayfasındaki kartlar ve detay sayfaları arasındaki sıra. yeni: true olan kart "En yeni" rozetini alır.
// devam: true olan kart turuncu "Devam ediyor" rozetini alır.
// odak: telefonda dar kapakta görselin görünen yeri (soldan yüzde).
// Metinler lib/sozluk.js içindedir: baslik / etiket / ozet birer sözlük anahtarıdır.
export const PROJELER = [
  { slug: 'etheria', kat: 'yazilim', devam: true, img: '/img/etheria-onizleme.webp', odak: '58%', etiket: 'et.label', baslik: 'et.h', ozet: 'k.et', araclar: ['Godot 4', 'GDScript', 'C#'] },
  { slug: 'konut-tahmini', kat: 'veri', yeni: true, img: '/img/konut-tahmini-onizleme.png', odak: '88%', etiket: 'kp.label', baslik: 'kp.h', ozet: 'k.konut', araclar: ['Python', 'XGBoost', 'Streamlit'] },
  { slug: 'mitre-attack', kat: 'guvenlik', img: '/img/mitre-attack-onizleme.png', odak: '47%', etiket: 'p0.label', baslik: 'p0.h', ozet: 'k.mitre', araclar: ['Python', 'networkx', 'Cytoscape.js'] },
  { slug: 'enflasyon', kat: 'veri', img: '/img/enflasyon-onizleme.png', odak: '92%', etiket: 'enf.label', baslik: 'p1.h', ozet: 'k.enf', araclar: ['Python', 'D3.js', 'TÜİK'] },
  { slug: 'zafiyet-panosu', kat: 'guvenlik', img: '/img/zafiyet-panosu-onizleme.webp', odak: '62%', etiket: 'zp.card.label', baslik: 'zp.h', ozet: 'k.zaf', araclar: ['Python', 'Azure', 'ECharts'] },
  { slug: 'uzum-rekoltesi', kat: 'veri', img: '/img/uzum-rekoltesi-onizleme.webp', odak: '73%', etiket: 'p2.label', baslik: 'p2.h', ozet: 'k.uzum', araclar: ['Python'] },
  { slug: 'oyun-eklentileri', kat: 'yazilim', img: '/img/oyun-eklentileri-onizleme.webp', odak: '52%', etiket: 'p3.label', baslik: 'p3.h', ozet: 'k.oyun', araclar: [] },
];

export const KATEGORILER = ['hepsi', 'veri', 'guvenlik', 'yazilim'];
