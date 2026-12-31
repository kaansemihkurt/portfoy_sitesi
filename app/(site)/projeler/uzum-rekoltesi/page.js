import { GithubIkon } from '@/components/Ikonlar';
import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';

export const metadata = {
  title: 'İklim Şartlarının Üzüm Rekoltesine Etkisi | Kaan Semih Kurt',
  description: 'İklim faktörlerinin üzüm hasat verimliliğine etkisini inceleyen bitirme projesi.',
};

export default function UzumSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <div className="page-head rv">
        <p className="eyebrow" data-i="p2.label">BİTİRME PROJESİ</p>
        <h1 data-i="p2.h">İklim Şartlarının Üzüm Tarım Rekoltesine Etkisi</h1>
        <p data-i="p2.d">İklim faktörlerinin üzüm hasat verimliliğine etkisini inceleyen büyük veri projesi.</p>
      </div>
      <div className="card feature rv" style={{ marginTop: 28 }}>
        <span className="thumb-link"><img className="thumb" src="/img/uzum-rekoltesi-onizleme.webp" width="900" height="470" alt="" /></span>
        <div className="body">
          <h2 data-i="g.how">Nasıl yaptım?</h2>
          <ul style={{ marginTop: 14 }}><li data-i="p2.b1">Python ile veri setlerini işledim.</li><li data-i="p2.b2">Geçmiş verileri modelleyip tarımsal verim analizi yaptım.</li></ul>
          <ul className="tags"><li className="tag">Python</li><li className="tag" data-i="p2.t2">Veri analizi</li><li className="tag" data-i="p2.t3">Modelleme</li></ul>
          <span className="off"><GithubIkon /><span data-i="off">Bu projeye şu an erişilemiyor.</span></span>
        </div>
      </div>
      <ProjeSonraki slug="uzum-rekoltesi" />
    </main>
  );
}
