import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';
import { GUNCELLEMELER } from '@/lib/etheria';
import { ceviri } from '@/lib/sozluk';

export const metadata = {
  title: 'ETHERIA | Kaan Semih Kurt',
  description: 'ETHERIA: Godot 4 ile geliştirilen açık dünya piksel RPG. Proje devam ediyor.',
};

const RESIMLER = [['kizil-pervane', 'et.i1'], ['koy', 'et.i2'], ['fener-yutan', 'et.i3'], ['lucien', 'et.i4'], ['aldric', 'et.i5'], ['cig-devi', 'et.i6']];

export default function EtheriaSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <div className="page-head rv">
        <span className="yeni-rozet devam duz" data-i="g.ongoing">{ceviri('g.ongoing', 'tr')}</span>
        <p className="eyebrow" data-i="et.label">{ceviri('et.label', 'tr')}</p>
        <h1>ETHERIA</h1>
        <p data-i="et.d">{ceviri('et.d', 'tr')}</p>
      </div>
      <div className="oyun-kareleri rv">
        {RESIMLER.map(([ad, k]) => (
          <figure key={ad}>
            <img src={`/img/etheria/${ad}.png`} width="854" height="480" loading="lazy" alt="" />
            <figcaption data-i={k}>{ceviri(k, 'tr')}</figcaption>
          </figure>
        ))}
      </div>
      <section className="card detay rv">
        <h2 data-i="et.about">{ceviri('et.about', 'tr')}</h2>
        <ul>{['et.b1', 'et.b2', 'et.b3'].map((k) => <li key={k} data-i={k}>{ceviri(k, 'tr')}</li>)}</ul>
        <ul className="tags"><li className="tag">Godot 4</li><li className="tag">GDScript</li><li className="tag">C#</li><li className="tag" data-i="et.t1">{ceviri('et.t1', 'tr')}</li></ul>
      </section>
      <section className="card detay">
        <h2 data-i="et.log">{ceviri('et.log', 'tr')}</h2>
        <p className="soluk" data-i="et.logd">{ceviri('et.logd', 'tr')}</p>
        {['tr', 'en', 'ja'].map((dil) => (
          <div key={dil} className={`dil-${dil}`} lang={dil}>
            <ol className="surumler">
              {GUNCELLEMELER.map((g) => <li key={g.tr[0]}><strong>{g[dil][0]}</strong><span>{g[dil][1]}</span></li>)}
            </ol>
          </div>
        ))}
      </section>
      <ProjeSonraki slug="etheria" />
    </main>
  );
}