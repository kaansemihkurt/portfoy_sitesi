import { GithubIkon } from '@/components/Ikonlar';
import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';

export const metadata = {
  title: 'Oyun İçi Eklenti Geliştirme | Kaan Semih Kurt',
  description: 'Çok oyunculu bir oyun platformu için market ve rütbe sistemi eklentileri.',
};

export default function OyunEklentileriSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <div className="page-head rv">
        <p className="eyebrow" data-i="p3.label">YAZILIM PROJESİ</p>
        <h1 data-i="p3.h">Oyun İçi Eklenti (Plugin) Geliştirme</h1>
        <p data-i="p3.d">Çok oyunculu bir oyun platformu için mimarisini kurup sıfırdan kodladığım iki sistem eklentisi.</p>
      </div>
      <div className="card feature rv" style={{ marginTop: 28 }}>
        <span className="thumb-link"><img className="thumb" src="/img/oyun-eklentileri-onizleme.webp" width="900" height="470" alt="" /></span>
        <div className="body">
          <ul>
            <li><strong data-i="p3.b1l">Market sistemi:</strong> <span data-i="p3.b1">Oyuncuların oyun içi ekonomide ticaret yapmasını sağlayan dinamik altyapı.</span></li>
            <li><strong data-i="p3.b2l">Rütbe sistemi:</strong> <span data-i="p3.b2">Oyuncu ilerlemesini takip eden ve seviyelendiren hiyerarşik kayıt yapısı.</span></li>
          </ul>
          <ul className="tags"><li className="tag" data-i="p3.t1">Çok oyunculu</li><li className="tag" data-i="p3.t2">Market</li><li className="tag" data-i="p3.t3">Rütbe</li></ul>
          <span className="off"><GithubIkon /><span data-i="off">Bu projeye şu an erişilemiyor.</span></span>
        </div>
      </div>
      <ProjeSonraki slug="oyun-eklentileri" />
    </main>
  );
}
