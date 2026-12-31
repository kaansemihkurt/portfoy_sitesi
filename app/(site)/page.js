import Link from 'next/link';
import { sql } from '@/lib/db';
import SssListesi from '@/components/SssListesi';
import YilbasiAgaci from '@/components/YilbasiAgaci';
import YilbasiSayaci from '@/components/YilbasiSayaci';
import { PROJELER } from '@/lib/projeler';
import { ceviri } from '@/lib/sozluk';

export const dynamic = 'force-dynamic';

export default async function AnaSayfa() {
  // Görev 3.2 sorgusu (sıra numarasına göre ilk 5); sitede yalnızca yayındaki kayıtlar gösterilir.
  const oneCikanlar = await sql`
    SELECT id, soru, cevap, soru_en, cevap_en, soru_ja, cevap_ja, sira
    FROM sss
    WHERE yayinda = true
    ORDER BY sira ASC
    LIMIT 5`;

  return (
    <main id="main" className="wrap">
      <div className="hero">
        <div className="rv">
          <p className="eyebrow" data-i="hero.eyebrow">MCBÜ · Son sınıf öğrencisi</p>
          <h1>Kaan Semih <em>Kurt</em></h1>
          <p className="kana" lang="ja" data-i="hero.kana"></p>
          <p className="role" data-i="hero.role">Büyük Veri Analistliği Öğrencisi</p>
          <p className="lead" data-i="hero.lead">Veri analizi, yazılım ve donanım alanlarında çalışan; öğrenmeye açık ve proje odaklı biriyim.</p>
          <div className="actions">
            <Link className="btn pri" href="/projeler" data-i="hero.cta1">Projelerimi gör →</Link>
            <a className="btn" href="#hakkimda" data-i="hero.cta2">Hakkımda</a>
          </div>
          <YilbasiSayaci />
        </div>
        <YilbasiAgaci />
        <aside className="card glance rv">
          <p className="gt" data-i="glance.title">Bir bakışta</p>
          <dl>
            <div className="row"><dt data-i="glance.k1">Program</dt><dd data-i="glance.v1">Büyük Veri Analistliği (ön lisans)</dd></div>
            <div className="row"><dt data-i="glance.k2">Üniversite</dt><dd data-i="glance.v2">Manisa Celal Bayar Üniversitesi</dd></div>
            <div className="row"><dt data-i="glance.k3">Konum</dt><dd data-i="glance.v3">Şehzadeler, Manisa</dd></div>
            <div className="row"><dt data-i="glance.k4">Odak</dt><dd data-i="glance.v4">Veri analizi · Yazılım · Donanım</dd></div>
          </dl>
        </aside>
      </div>

      <div className="stats rv">
        <div><b data-i="stat.1.n">9 ay</b><span data-i="stat.1.l">endüstriyel staj</span></div>
        <div><b>{PROJELER.length}</b><span data-i="stat.2.l">proje</span></div>
        <div><b>3</b><span data-i="stat.3.l">programlama dili</span></div>
      </div>

      <section className="section" id="hakkimda">
        <div className="sec-head rv"><span className="n">01</span><h2 data-i="about.title">Hakkımda</h2></div>
        <div className="about rv">
          <p className="pull" data-i="about.q">Mühendislik temelleri, analitik düşünme.</p>
          <div>
            <p data-i="about.p1">Manisa Celal Bayar Üniversitesi Büyük Veri Analistliği programının son sınıfındayım. Lisede makine teknisyenliği okuyarak edindiğim mühendislik temellerini ve analitik düşünme becerimi, havacılık sanayisindeki 9 aylık stajımla profesyonel iş ortamına taşıdım.</p>
            <p data-i="about.p2">Python ve C# ile yazılım projeleri geliştiriyorum. Donanım mimarisi bilgimle sistem performansını artıracak çözümler üretebiliyorum. Teknik problem çözmeyi ve yeni şeyler öğrenmeyi seviyorum.</p>
          </div>
        </div>
      </section>

      <section className="section" id="yolculuk">
        <div className="sec-head rv"><span className="n">02</span><h2 data-i="journey.title">Eğitim ve deneyim</h2></div>
        <div className="tl">
          <div className="ti now rv"><i className="dot"></i><article className="card lift"><p className="d" data-i="j1.date">ŞİMDİ · EĞİTİM</p><h3 data-i="j1.h">Büyük Veri Analistliği (Ön Lisans)</h3><p className="sub" data-i="j1.s">Manisa Celal Bayar Üniversitesi · Devam ediyor, son yıl</p></article></div>
          <div className="ti rv"><i className="dot"></i><article className="card lift"><p className="d" data-i="j2.date">2024 · EĞİTİM</p><h3 data-i="j2.h">Makine Teknisyenliği</h3><p className="sub" data-i="j2.s">MOSTEM Mesleki ve Teknik Anadolu Lisesi</p></article></div>
          <div className="ti rv"><i className="dot"></i><article className="card lift"><p className="d" data-i="j3.date">2023–2024 · DENEYİM (9 AY)</p><h3 data-i="j3.h">Makine Teknisyeni (Stajyer)</h3><p className="sub" data-i="j3.s">HMS Uçak ve Havacılık Sanayi, Manisa</p>
            <ul>
              <li data-i="j3.b1">Lise son sınıfta, havacılık ve uzay sanayisinin yüksek kalite standartlarındaki üretim süreçlerinde görev aldım.</li>
              <li data-i="j3.b2">Fabrika ortamında endüstriyel disiplin, iş güvenliği ve takım çalışması konularında doğrudan deneyim kazandım.</li>
            </ul>
          </article></div>
        </div>
      </section>

      <section className="section" id="yetenekler">
        <div className="sec-head rv"><span className="n">03</span><h2 data-i="skills.title">Yetenekler</h2></div>
        <div className="skills">
          <div className="card lift rv"><h3 data-i="sk1.h">Yazılım ve programlama</h3>
            <ul className="tags"><li className="tag s" data-i="sk1.t1">Python · İyi</li><li className="tag s" data-i="sk1.t2">C# · İyi</li><li className="tag" data-i="sk1.t3">Java · Temel</li></ul></div>
          <div className="card lift rv"><h3 data-i="sk2.h">Bilgisayar ve donanım</h3>
            <ul className="tags"><li className="tag" data-i="sk2.t1">Donanım mimarisi</li><li className="tag" data-i="sk2.t2">Parça uyumluluğu</li><li className="tag" data-i="sk2.t3">Sistem toplama</li><li className="tag" data-i="sk2.t4">Darboğaz (bottleneck) analizi</li><li className="tag" data-i="sk2.t5">Performans optimizasyonu</li><li className="tag" data-i="sk2.t6">Arıza tespiti</li><li className="tag" data-i="sk2.t7">Donanım iyileştirme</li></ul></div>
          <div className="card lift rv"><h3 data-i="sk3.h">Araçlar</h3>
            <ul className="tags"><li className="tag">Excel</li><li className="tag">Word</li><li className="tag">PowerPoint</li></ul>
            <p className="note" data-i="sk3.note">Raporlama, veri tablolama ve proje sunumu için ileri düzeyde.</p></div>
        </div>
      </section>

      <section className="section" id="proje">
        <div className="sec-head rv"><span className="n">04</span><h2 data-i="feat.title">Öne çıkan proje</h2></div>
        <article className="card feature rv">
          <Link className="thumb-link" href="/projeler/etheria">
            <img className="thumb" src="/img/etheria-onizleme.webp" width="900" height="470" loading="lazy" alt={ceviri('et.alt', 'tr')} data-i-attr="alt:et.alt" />
          </Link>
          <div className="body">
            <span className="yeni-rozet devam duz" data-i="g.ongoing">{ceviri('g.ongoing', 'tr')}</span>
            <p className="eyebrow" data-i="et.label">{ceviri('et.label', 'tr')}</p>
            <h3 data-i="et.h">{ceviri('et.h', 'tr')}</h3>
            <p style={{ marginTop: 14 }} data-i="et.d">{ceviri('et.d', 'tr')}</p>
            <ul>
              <li data-i="et.b1">{ceviri('et.b1', 'tr')}</li>
              <li data-i="et.b2">{ceviri('et.b2', 'tr')}</li>
            </ul>
            <ul className="tags"><li className="tag">Godot 4</li><li className="tag">GDScript</li><li className="tag">C#</li><li className="tag" data-i="et.t1">{ceviri('et.t1', 'tr')}</li></ul>
            <div className="links">
              <Link className="rep" href="/projeler/etheria" data-i="g.open">{ceviri('g.open', 'tr')}</Link>
            </div>
          </div>
        </article>
        <p style={{ marginTop: 20 }}><Link className="rep" href="/projeler" data-i="feat.all">Tüm projeleri gör →</Link></p>
      </section>

      <section className="section" id="sss">
        <div className="sec-head rv"><span className="n">05</span><h2 data-i="faq.feat">Öne çıkan sorular</h2></div>
        {oneCikanlar.length > 0 ? (
          <div className="rv"><SssListesi sorular={oneCikanlar} /></div>
        ) : (
          <p className="note" data-i="faq.empty">Henüz yayında bir soru yok.</p>
        )}
        <p style={{ marginTop: 20 }}><Link className="rep" href="/sss" data-i="faq.all">Tüm soruları gör →</Link></p>
      </section>

      <section className="cta rv">
        <div>
          <h2 data-i="cta.title">Birlikte çalışalım.</h2>
          <p data-i="cta.text">Bir proje fikrin ya da sorun varsa bana yazabilirsin.</p>
        </div>
        <Link className="btn pri" href="/iletisim" data-i="cta.btn">İletişime geç →</Link>
      </section>
    </main>
  );
}
