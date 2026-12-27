import { GithubIkon } from '@/components/Ikonlar';
import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';

export const metadata = {
  title: 'MITRE ATT&CK Ağ Analizi | Kaan Semih Kurt',
  description: 'Tehdit istihbaratında iki parçalı ağ analizi: 174 siber tehdit grubu ve 515 saldırı tekniğinden oluşan etkileşimli ağ.',
};

// Sosyal Ağ Analizi dönem ödevi — etkileşimli ağ portföye gömülü (iframe).
// Ağ sayfası tek dosyadır: public/ag/mitre-attack.html (Cytoscape.js ve veri içine gömülü).
export default function MitreAttackSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <div className="page-head rv">
        <p className="eyebrow" data-i="mitre.eyebrow">SOSYAL AĞ ANALİZİ · MITRE ATT&amp;CK v20.0</p>
        <h1 data-i="p0.h">Tehdit İstihbaratında İki Parçalı Ağ Analizi (MITRE ATT&amp;CK)</h1>
        <p data-i="mitre.lead">Düğümlere tıklayın, grup veya teknik arayın, toplulukları filtreleyin. Ağın kendi TR/EN düğmesi sağ üst köşededir.</p>
      </div>
      <div className="card rv" style={{ marginTop: 28, padding: 0, overflow: 'hidden' }}>
        <iframe
          src="/ag/mitre-attack.html"
          title="MITRE ATT&CK tehdit grubu – teknik ağı"
          loading="lazy"
          style={{ width: '100%', height: '78vh', minHeight: 560, border: 0, display: 'block' }}
        />
      </div>
      <div className="links rv" style={{ marginTop: 18, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <a className="rep" href="/ag/mitre-attack.html" target="_blank" rel="noopener" data-i="mitre.full">Tam ekran aç ↗</a>
        <a className="rep" href="https://github.com/kaansemihkurt/mitre-attack-network-analysis" target="_blank" rel="noopener">
          <GithubIkon /><span data-i="p0.gh">Projeyi GitHub&apos;da gör</span>
        </a>
      </div>
      <section className="card detay rv">
        <h2 data-i="g.how">Nasıl yaptım?</h2>
        <p data-i="p0.d">Sosyal Ağ Analizi dersi dönem ödevi. 174 siber tehdit grubunu kullandıkları 515 saldırı tekniğine bağlayan iki parçalı ağı kurdum; hangi grupların benzer davrandığını ve sınırlı bütçeli bir savunma ekibinin hangi teknikleri önce tespit etmesi gerektiğini ağ analiziyle yanıtladım.</p>
        <ul><li data-i="p0.b1">Python (networkx) ile MITRE ATT&amp;CK STIX verisinden ağı kurdum; Newman ağırlıklı projeksiyon, Louvain/Leiden toplulukları ve 100 rastgele ağlık null model ile topluluk yapısının rastlantı olmadığını gösterdim.</li><li data-i="p0.b2">Açgözlü kapsama analiziyle yalnızca 6 tekniğin grupların %90&apos;ını yakaladığını buldum; sonuçları arama, detay paneli ve topluluk filtresi olan TR/EN etkileşimli bir ağda (Cytoscape.js) yayımladım.</li></ul>
        <ul className="tags"><li className="tag">Python</li><li className="tag">networkx</li><li className="tag" data-i="p0.t3">Ağ analizi</li><li className="tag" data-i="p0.t4">Siber güvenlik</li><li className="tag">Cytoscape.js</li></ul>
      </section>
      <ProjeSonraki slug="mitre-attack" />
    </main>
  );
}
