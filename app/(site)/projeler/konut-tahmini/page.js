import KonutDetay from '@/components/KonutDetay';
import { ProjeGeri, ProjeSonraki } from '@/components/ProjeGezinme';

export const metadata = {
  title: 'Konut Satışlarının Makine Öğrenmesi ile Tahmini | Kaan Semih Kurt',
  description: "Türkiye'de aylık konut satışlarının 24 ay ileri tahmini: 81 il, sekiz model, etkileşimli faiz senaryoları.",
};

export default function KonutTahminiSayfasi() {
  return (
    <main id="main" className="wrap">
      <ProjeGeri />
      <KonutDetay />
      <ProjeSonraki slug="konut-tahmini" />
    </main>
  );
}
