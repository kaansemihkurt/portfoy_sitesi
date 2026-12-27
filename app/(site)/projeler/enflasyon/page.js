import { GithubIkon } from '@/components/Ikonlar';
import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';

export const metadata = {
  title: 'Enflasyon Ortalaması Neyi Saklıyor? | Kaan Semih Kurt',
  description: "TÜİK'in TÜFE verileriyle 13 harcama grubunun 2020'den 2026'ya nasıl farklı hızlarda pahalandığını anlatan veri hikâyesi.",
};

const SITE = 'https://kaansemihkurt.github.io/tufe-enflasyon/';

export default function EnflasyonSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <div className="page-head rv">
        <p className="eyebrow" data-i="enf.label">VERİ HİKÂYESİ PROJESİ</p>
        <h1 data-i="p1.h">Enflasyon Ortalaması Neyi Saklıyor?</h1>
        <p data-i="p1.d">Kullanıcı Arayüzü Tasarımı dersi için hazırladığım proje. TÜİK&apos;in TÜFE verilerini kullanarak 13 harcama grubunun 2020&apos;den 2026&apos;ya nasıl farklı hızlarda pahalandığını anlatan, kaydırmayla ilerleyen interaktif bir veri hikâyesi.</p>
        <div className="links" style={{ marginTop: 18 }}>
          <a className="btn pri" href={SITE} target="_blank" rel="noopener" data-i="p1.live">Canlı siteyi aç →</a>
          <a className="rep" href="https://github.com/kaansemihkurt/tufe-enflasyon" target="_blank" rel="noopener"><GithubIkon /><span data-i="p1.gh">Projeyi GitHub&apos;da gör</span></a>
        </div>
      </div>

      <div className="stats rv">
        <div><b data-i="enf.n1">%765</b><span data-i="enf.l1">genel fiyat artışı (Aralık 2020 – Eylül 2026)</span></div>
        <div><b data-i="enf.n2">%1.281</b><span data-i="enf.l2">en çok artan grup: eğitim</span></div>
        <div><b data-i="enf.n3">%209</b><span data-i="enf.l3">en az artan grup: giyim</span></div>
      </div>

      <section className="card detay rv">
        <h2 data-i="enf.see">Hikâyeyi burada gez</h2>
        <p className="soluk" data-i="enf.seed">Çerçevenin içinde aşağı kaydır; grafikler sen ilerledikçe değişir.</p>
        <div className="gomulu"><iframe src={SITE} title="Enflasyon Ortalaması Neyi Saklıyor?" loading="lazy" /></div>
      </section>

      <section className="card detay rv">
        <h2 data-i="enf.find">Neler buldum?</h2>
        <ul><li data-i="enf.f1">Genel fiyat düzeyi yaklaşık 8,65 katına çıktı, ama bu ortalama gruplar arasındaki büyük farkları gizliyor.</li><li data-i="enf.f2">13 grubun 7&apos;si ortalamanın üstünde arttı; bu gruplar bugünkü sepetin yaklaşık %69,5&apos;ini oluşturuyor.</li><li data-i="enf.f3">Eğitimdeki artış, giyimdekinin yaklaşık 6 katı.</li></ul>
      </section>

      <section className="card detay rv">
        <h2 data-i="g.how">Nasıl yaptım?</h2>
        <ul><li data-i="p1.b1">Python (pandas) ile iki TÜİK dosyasını birleştirip tüm serileri Aralık 2020 = 100 olacak şekilde yeniden tabanladım; sonuçları TÜİK&apos;in yayımladığı tabloyla doğruladım.</li><li data-i="p1.b2">D3.js ile kaydırmayla canlanan çizgi grafiği, sıralı çubuk grafik ve treemap ile kullanıcının dönem ile grup seçip kendi karşılaştırmasını yapabildiği keşif aracını kodladım.</li></ul>
        <ul className="tags"><li className="tag">Python</li><li className="tag">D3.js</li><li className="tag" data-i="p1.t3">Veri hikâyeciliği</li><li className="tag">TÜİK</li></ul>
      </section>
      <ProjeSonraki slug="enflasyon" />
    </main>
  );
}
