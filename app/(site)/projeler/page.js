import ProjeGalerisi from '@/components/ProjeGalerisi';
import { GithubIkon } from '@/components/Ikonlar';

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
      <ProjeGalerisi />
      <div className="card more rv" style={{ marginTop: 34 }}>
        <p data-i="more.t">Daha fazla proje ve kod için GitHub profilime göz atabilirsin.</p>
        <a className="btn pri" href="https://github.com/kaansemihkurt" target="_blank" rel="noopener"><GithubIkon size={18} /><span data-i="more.b">GitHub profilim</span></a>
      </div>
    </main>
  );
}
