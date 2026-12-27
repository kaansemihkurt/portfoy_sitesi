import { GithubIkon, YildizIkon } from '@/components/Ikonlar';

// ⚠ KAAN: Zafiyet panosu canlı adresini yaz (ör. 'https://xxx.azurestaticapps.net'); null iken link gösterilmez.
const ZAFIYET_URL = null;

export const metadata = {
  title: 'Projeler | Kaan Semih Kurt',
  description: 'Kaan Semih Kurt - Büyük veri analizi ve yazılım projeleri.',
};

export default function ProjelerSayfasi() {
  return (
    <main id="main" className="wrap">
      <div className="page-head rv">
        <p className="eyebrow">01 / 04</p>
        <h1 data-i="proj.title">Projeler</h1>
        <p data-i="proj.lead">Ders, bitirme ve yazılım çalışmalarımdan seçmeler.</p>
      </div>
      <div style={{ marginTop: 44 }}>
        <article className="card feature yildizli rv">
          <p className="yildiz-rozet"><YildizIkon /><span data-i="kp.star">Yıldızlı proje</span></p>
          <a className="thumb-link" href="/img/konut-tahmini-onizleme.png" target="_blank" rel="noopener">
            <img className="thumb" src="/img/konut-tahmini-onizleme.png" width="900" height="470" alt="Aylık konut satışı grafiği: 2020–2026 gerçekleşen satışlar ve Ekim 2028'e kadar tahmin; 2027 tahmini 1,68 milyon, test R² 0,64'ten 0,78'e" data-i-attr="alt:kp.alt" />
          </a>
          <div className="body">
            <p className="eyebrow" data-i="kp.label">MAKİNE ÖĞRENMESİ PROJESİ</p>
            <h3 data-i="kp.h">Türkiye&apos;de Konut Satışlarının Makine Öğrenmesi ile Tahmini</h3>
            <p style={{ marginTop: 14 }} data-i="kp.d">Uygulamalı Veri Analizi dersi projesi. 81 ilin 2013–2026 aylık konut satışlarını kredi faizi, enflasyon, kur ve Google aramalarıyla birleştirip önümüzdeki 24 ayı tahmin ettim. Model, 2027 için 1,68 milyon satış öngörüyor.</p>
            <ul>
              <li data-i="kp.b1">Sekiz modeli aynı 36 test ayında karşılaştırdım. İlk modelde 0,64 olan test R² değeri, SARIMAX, UCM ve XGBoost&apos;u birleştiren son modelde 0,78&apos;e çıktı; ortalama aylık hata %9,0.</li>
              <li data-i="kp.b2">Farklı faiz senaryolarında tahminin nasıl değiştiğini gösteren bir Streamlit uygulaması geliştirdim. SHAP analizinde en etkili değişken konut kredisi faizi çıktı.</li>
            </ul>
            <ul className="tags"><li className="tag">Python</li><li className="tag">XGBoost</li><li className="tag">SARIMAX</li><li className="tag" data-i="kp.t4">Zaman serisi</li><li className="tag">Streamlit</li><li className="tag">TÜİK</li></ul>
            <div className="links">
              <a className="rep" href="/img/konut-tahmini-onizleme.png" target="_blank" rel="noopener" data-i="kp.big">Tahmin grafiğini büyüt ↗</a>
            </div>
          </div>
        </article>

        <article className="card feature rv" style={{ marginTop: 24 }}>
          <a className="thumb-link" href="/projeler/mitre-attack">
            <img className="thumb" src="/img/mitre-attack-onizleme.png" width="900" height="470" loading="lazy" alt="MITRE ATT&CK tehdit grubu–teknik ağının önizlemesi: renkli düğümler tehdit grubu toplulukları, gri düğümler teknikler" data-i-attr="alt:p0.alt" />
          </a>
          <div className="body">
            <p className="eyebrow" data-i="p0.label">SOSYAL AĞ ANALİZİ PROJESİ</p>
            <h3 data-i="p0.h">Tehdit İstihbaratında İki Parçalı Ağ Analizi (MITRE ATT&amp;CK)</h3>
            <p style={{ marginTop: 14 }} data-i="p0.d">Sosyal Ağ Analizi dersi dönem ödevi. 174 siber tehdit grubunu kullandıkları 515 saldırı tekniğine bağlayan iki parçalı ağı kurdum; hangi grupların benzer davrandığını ve sınırlı bütçeli bir savunma ekibinin hangi teknikleri önce tespit etmesi gerektiğini ağ analiziyle yanıtladım.</p>
            <ul>
              <li data-i="p0.b1">Python (networkx) ile MITRE ATT&amp;CK STIX verisinden ağı kurdum; Newman ağırlıklı projeksiyon, Louvain/Leiden toplulukları ve 100 rastgele ağlık null model ile topluluk yapısının rastlantı olmadığını gösterdim.</li>
              <li data-i="p0.b2">Açgözlü kapsama analiziyle yalnızca 6 tekniğin grupların %90&apos;ını yakaladığını buldum; sonuçları arama, detay paneli ve topluluk filtresi olan TR/EN etkileşimli bir ağda (Cytoscape.js) yayımladım.</li>
            </ul>
            <ul className="tags"><li className="tag">Python</li><li className="tag">networkx</li><li className="tag" data-i="p0.t3">Ağ analizi</li><li className="tag" data-i="p0.t4">Siber güvenlik</li><li className="tag">Cytoscape.js</li></ul>
            <div className="links">
              <a className="rep" href="/projeler/mitre-attack" data-i="p0.live">Etkileşimli ağı aç →</a>
              <a className="rep" href="https://github.com/kaansemihkurt/mitre-attack-network-analysis" target="_blank" rel="noopener"><GithubIkon /><span data-i="p0.gh">Projeyi GitHub&apos;da gör</span></a>
            </div>
          </div>
        </article>

        <article className="card feature rv" style={{ marginTop: 24 }}>
          <a className="thumb-link" href="https://kaansemihkurt.github.io/tufe-enflasyon/" target="_blank" rel="noopener">
            <img className="thumb" src="/img/enflasyon-onizleme.png" width="900" height="470" loading="lazy" alt="Enflasyon veri hikâyesinin önizlemesi: 13 harcama grubunun fiyat artışı, eğitim %1.281, giyim %209, genel TÜFE %765" data-i-attr="alt:p1.alt" />
          </a>
          <div className="body">
            <p className="eyebrow" data-i="p1.label">ÖNE ÇIKAN PROJE</p>
            <h3 data-i="p1.h">Enflasyon Ortalaması Neyi Saklıyor?</h3>
            <p style={{ marginTop: 14 }} data-i="p1.d">Kullanıcı Arayüzü Tasarımı dersi için hazırladığım proje. TÜİK&apos;in TÜFE verilerini kullanarak 13 harcama grubunun 2020&apos;den 2026&apos;ya nasıl farklı hızlarda pahalandığını anlatan, kaydırmayla ilerleyen interaktif bir veri hikâyesi.</p>
            <ul>
              <li data-i="p1.b1">Python (pandas) ile iki TÜİK dosyasını birleştirip tüm serileri Aralık 2020 = 100 olacak şekilde yeniden tabanladım; sonuçları TÜİK&apos;in yayımladığı tabloyla doğruladım.</li>
              <li data-i="p1.b2">D3.js ile kaydırmayla canlanan çizgi grafiği, sıralı çubuk grafik ve treemap ile kullanıcının dönem ile grup seçip kendi karşılaştırmasını yapabildiği keşif aracını kodladım.</li>
            </ul>
            <ul className="tags"><li className="tag">Python</li><li className="tag">D3.js</li><li className="tag" data-i="p1.t3">Veri hikâyeciliği</li><li className="tag">TÜİK</li></ul>
            <div className="links">
              <a className="rep" href="https://kaansemihkurt.github.io/tufe-enflasyon/" target="_blank" rel="noopener" data-i="p1.live">Canlı siteyi aç →</a>
              <a className="rep" href="https://github.com/kaansemihkurt/tufe-enflasyon" target="_blank" rel="noopener"><GithubIkon /><span data-i="p1.gh">Projeyi GitHub&apos;da gör</span></a>
            </div>
          </div>
        </article>

        <article className="card more rv" style={{ marginTop: 24 }}>
          <p className="eyebrow" data-i="zp.card.label">CANLI VERİ ÜRÜNÜ · BULUT GÜVENLİĞİ</p>
          <h3 data-i="zp.h">Zafiyet İstihbarat Panosu</h3>
          <p data-i="zp.card.d">NVD CVE ve CISA KEV verisini her sabah otomatik çeken, izleme listesi ve açıklanabilir öncelik puanıyla kritik zafiyetleri sıralayan SOC panosu. Ekip panosu Zero Trust erişimle (Entra ID + MFA, rol bazlı) korunuyor.</p>
          <ul className="tags"><li className="tag">Python</li><li className="tag">GitHub Actions</li><li className="tag">ECharts</li><li className="tag">Azure</li><li className="tag">PWA</li></ul>
          <div className="links" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
            <a className="btn pri" href="/projeler/zafiyet-panosu" data-i="zp.card.case">Vaka çalışması →</a>
            {ZAFIYET_URL && <a className="rep" href={ZAFIYET_URL} target="_blank" rel="noopener" data-i="zp.case.live">Canlı ürünü aç →</a>}
            <a className="rep" href="https://github.com/kaansemihkurt/zafiyet-panosu" target="_blank" rel="noopener"><GithubIkon /><span data-i="p0.gh">Projeyi GitHub&apos;da gör</span></a>
          </div>
        </article>

        <div className="pgrid">
          <article className="card lift pcard rv">
            <p className="label" data-i="p2.label">BİTİRME PROJESİ</p>
            <h3 data-i="p2.h">İklim Şartlarının Üzüm Tarım Rekoltesine Etkisi</h3>
            <p data-i="p2.d">İklim faktörlerinin üzüm hasat verimliliğine etkisini inceleyen büyük veri projesi.</p>
            <ul><li data-i="p2.b1">Python ile veri setlerini işledim.</li><li data-i="p2.b2">Geçmiş verileri modelleyip tarımsal verim analizi yaptım.</li></ul>
            <ul className="tags"><li className="tag">Python</li><li className="tag" data-i="p2.t2">Veri analizi</li><li className="tag" data-i="p2.t3">Modelleme</li></ul>
            <div className="foot"><span className="off" aria-disabled="true"><GithubIkon /><span data-i="off">Bu projeye şuan erişilemiyor.</span></span></div>
          </article>
          <article className="card lift pcard rv">
            <p className="label" data-i="p3.label">YAZILIM PROJESİ</p>
            <h3 data-i="p3.h">Oyun İçi Eklenti (Plugin) Geliştirme</h3>
            <p data-i="p3.d">Çok oyunculu bir oyun platformu için mimarisini kurup sıfırdan kodladığım iki sistem eklentisi.</p>
            <ul>
              <li><strong data-i="p3.b1l">Market sistemi:</strong> <span data-i="p3.b1">Oyuncuların oyun içi ekonomide ticaret yapmasını sağlayan dinamik altyapı.</span></li>
              <li><strong data-i="p3.b2l">Rütbe sistemi:</strong> <span data-i="p3.b2">Oyuncu ilerlemesini takip eden ve seviyelendiren hiyerarşik kayıt yapısı.</span></li>
            </ul>
            <ul className="tags"><li className="tag" data-i="p3.t1">Çok oyunculu</li><li className="tag" data-i="p3.t2">Market</li><li className="tag" data-i="p3.t3">Rütbe</li></ul>
            <div className="foot"><span className="off" aria-disabled="true"><GithubIkon /><span data-i="off">Bu projeye şuan erişilemiyor.</span></span></div>
          </article>
        </div>

        <div className="card more rv">
          <p data-i="more.t">Daha fazla proje ve kod için GitHub profilime göz atabilirsin.</p>
          <a className="btn pri" href="https://github.com/kaansemihkurt" target="_blank" rel="noopener"><GithubIkon size={18} /><span data-i="more.b">GitHub profilim</span></a>
        </div>
      </div>
    </main>
  );
}
