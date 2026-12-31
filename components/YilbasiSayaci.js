'use client';

import { useEffect, useState } from 'react';
import { YILBASI, geceYarisi, yilbasiAcik } from '@/lib/yilbasi';
import { useCeviri } from './useCeviri';
import { useDil } from './useDil';

const iki = (n) => String(n).padStart(2, '0');

// Yeni yıla geri sayım. Sıfırlanınca yerini kutlama yazısına bırakır; altındaki çubuk yılın yüzde kaçının bittiğini gösterir.
export default function YilbasiSayaci() {
  const [simdi, setSimdi] = useState(null);
  const cev = useCeviri();
  const dil = useDil();

  useEffect(() => {
    if (!yilbasiAcik()) return undefined;
    setSimdi(Date.now());
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, []);

  const kalan = simdi === null ? null : Math.max(0, Math.ceil((geceYarisi() - simdi) / 1000));
  const bitti = kalan === 0;
  const yil = bitti ? YILBASI.yil : YILBASI.yil - 1;
  const bas = new Date(yil, 0, 1).getTime(), son = new Date(yil + 1, 0, 1).getTime();
  const oran = simdi === null ? 0 : Math.min(100, Math.max(0, ((simdi - bas) / (son - bas)) * 100));
  // Aşağı yuvarlanır: yıl bitmeden %100 yazmasın
  const oranYazi = new Intl.NumberFormat(dil, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.floor(oran * 100) / 100);
  const parca = kalan === null ? ['--', '--', '--'] : [iki(Math.floor(kalan / 3600)), iki(Math.floor(kalan / 60) % 60), iki(kalan % 60)];

  return (
    <div className="yb yb-sayac">
      {bitti ? (
        <p className="yb-kutlu" role="status">{cev('yb.kutlu')}</p>
      ) : (
        <div className="yb-satir" role="timer">
          <span className="yb-kalan">{cev('yb.kalan')}</span>
          {['yb.sa', 'yb.dk', 'yb.sn'].map((a, i) => (
            <span className="yb-hane" key={a}><b key={parca[i]}>{parca[i]}</b><small>{cev(a)}</small></span>
          ))}
        </div>
      )}
      <div className="yb-cubuk" aria-hidden="true"><i style={{ width: `${oran}%` }} /></div>
      <p className="yb-oran">{cev('yb.oran').replace('{yil}', yil).replace('{oran}', dil === 'tr' ? `%${oranYazi}` : `${oranYazi}%`)}</p>
    </div>
  );
}
