import Link from 'next/link';
import { PROJELER } from '@/lib/projeler';
import { ceviri } from '@/lib/sozluk';

// Detay sayfalarının üstündeki "Tüm projeler" bağlantısı
export function ProjeGeri() {
  return <p className="proje-geri"><Link className="rep" href="/projeler" data-i="g.back">{ceviri('g.back', 'tr')}</Link></p>;
}

// Detay sayfalarının altındaki önceki / sonraki proje bağlantıları
export function ProjeSonraki({ slug }) {
  const i = PROJELER.findIndex((p) => p.slug === slug);
  const n = PROJELER.length;
  const kutular = [['g.prev', PROJELER[(i - 1 + n) % n]], ['g.next', PROJELER[(i + 1) % n]]];
  return (
    <nav className="proje-sonraki" aria-label="Diğer projeler" data-i-attr="aria-label:g.others">
      {kutular.map(([k, p]) => (
        <Link key={k} href={`/projeler/${p.slug}`}>
          <span className="klabel" data-i={k}>{ceviri(k, 'tr')}</span>
          <strong data-i={p.baslik}>{ceviri(p.baslik, 'tr')}</strong>
        </Link>
      ))}
    </nav>
  );
}
