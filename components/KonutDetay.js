'use client';

import { YildizIkon } from './Ikonlar';
import { useDil } from './useDil';
import KonutGrafigi from './KonutGrafigi';
import { ceviri } from '@/lib/sozluk';

// [model, eğitim R², test R², ortalama aylık hata %] — Tablo 1, 36 test ayı
const MODELLER = [
  ['naif', -0.355, -0.04, 21.0], ['SARIMA', 0.561, 0.505, 16.5], ['SARIMAX', 0.719, 0.419, 16.4], ['mlr', 0.597, 0.294, 16.4],
  ['Random Forest', 0.999, 0.416, 17.2], ['XGBoost', 0.963, 0.456, 15.6], ['ilk', 0.826, 0.64, 12.8], ['son', 0.848, 0.78, 9.0],
];
const SHAP = [36, 22, 15, 15, 6, 4, 3];

const METIN = {
  tr: {
    sayilar: [['1,68 milyon', '2027 satış tahmini'], ['0,78', 'test R² (ilk modelde 0,64)'], ['%9,0', 'ortalama aylık hata'], ['13.446', 'il ve ay gözlemi']],
    kesfetH: 'Tahmini keşfet',
    kesfet: 'Faiz senaryosunu değiştir; tek tek ayları görmek için grafiğin üzerinde gez ya da kaydırıcıyı kullan.',
    g: {
      senAd: 'Faiz senaryosu', araAd: 'Zaman aralığı', ara: ["2020'den beri", "2013'ten beri"],
      sen: { baz: ['Baz', '%28,19'], iyimser: ['İyimser', '%21'], kotumser: ['Kötümser', '%35'] },
      milyon: (v) => `${(v / 1e6).toLocaleString('tr', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} milyon`,
      t2027: '2027 satış tahmini', fark: (n, art) => `baz senaryodan %${n} ${art ? 'fazla' : 'az'}`, faiz: '2027 sonu politika faizi varsayımı',
      kaydir: 'Ay seç', ipucu: 'Bir ay seç, değeri burada görünsün.', adet: 'konut', gercek: 'gerçekleşen', tahmin: 'tahmin', bant: '%80 tahmin aralığı',
      araligi: (a, b) => `tahmin, olası aralık ${a} – ${b}`, alt: 'Aylık konut satışı grafiği (bin adet): gerçekleşen satışlar ve Ekim 2028\'e kadar seçilen senaryonun tahmini',
    },
    problemH: 'Problem',
    problem: "Konut satışları faiz, enflasyon ve ani şoklarla sert dalgalanıyor: Nisan 2020'de 45 bin, Aralık 2025'te 265 bin satış var. Soru şuydu: Önümüzdeki iki yılın satışları, geçmiş satışlar ve ekonomik göstergelerle ne kadar doğru tahmin edilebilir?",
    nasilH: 'Nasıl yaptım?',
    nasil: [
      ['Veri', "TÜİK'in il bazında aylık satışlarını TCMB verileri (kredi faizi, TÜFE, dolar kuru, konut fiyat endeksi) ve \"satılık daire\" Google aramalarıyla birleştirdim: 81 il × 166 ay."],
      ['Sınav', "Bütün modelleri, eğitimde hiç görmedikleri aynı 36 ayda (Kasım 2022 – Ekim 2025) sınadım."],
      ['Geliştirme', '78 yöntem denedim. Skoru asıl yükselten, "gerçek aylık taksit" bilgisi oldu: 120 ay vadeli bir konut kredisinin enflasyondan arındırılmış ödemesi.'],
      ['Son model', 'Taksit bilgisini kullanan SARIMAX ve UCM (gözlenmeyen bileşenler modeli) ile 81 ilin verisiyle eğitilen XGBoost tahminlerinin ortalaması.'],
    ],
    modelH: 'Model karşılaştırması', model: 'Model', egitim: 'Eğitim R²', test: 'Test R²', hata: 'Aylık hata',
    adlar: { naif: 'Naif (geçen yılı tekrarla)', mlr: 'Doğrusal regresyon', ilk: 'İlk birleşik model', son: 'Son birleşik model' },
    modelNot: "Test R² 1'e ne kadar yakınsa tahmin gerçeğe o kadar yakındır. Random Forest eğitimde 0,999 alıp testte 0,416'ya düştü: veriyi öğrenmek yerine ezberledi.",
    shapH: 'Satışları en çok ne etkiliyor?', shapNot: "XGBoost modelinde SHAP analiziyle ölçülen paylar (yuvarlanmış).",
    shap: ['Konut kredisi faizi', 'Google aramaları', 'Geçen yılın değişimi', 'Takvim (iş günü, bayram)', 'Şoklar (pandemi, deprem)', 'TÜFE ve kur', 'İl ölçeği'],
    sonucH: 'Sonuç ve sınırlar',
    sonuc: [
      'Son model, geçen yılı aynen tekrar eden naif yönteme göre %57 daha az hata yapıyor.',
      'Gerçek aylık taksit %10 arttığında satışlar yaklaşık %3,7 azalıyor.',
      '78 yöntem aynı 36 ayda denendiği için 0,78 biraz iyimser. Seçimde hiç kullanılmayan son 12 ayda R² 0,79, aylık hata %11,7 çıktı.',
    ],
    yuzde: (v) => `%${v.toLocaleString('tr')}`, yuzde1: (v) => `%${v.toLocaleString('tr', { minimumFractionDigits: 1 })}`, r2: (v) => v.toLocaleString('tr', { minimumFractionDigits: 3 }),
    kaynak: 'Veri: TÜİK, TCMB EVDS, Google Trends. Baz senaryo: TCMB Piyasa Katılımcıları Anketi, Kasım 2026.',
  },
  en: {
    sayilar: [['1.68 million', 'sales forecast for 2027'], ['0.78', 'test R² (0.64 in the first model)'], ['9.0%', 'average monthly error'], ['13,446', 'province-month observations']],
    kesfetH: 'Explore the forecast',
    kesfet: 'Change the interest rate scenario; hover over the chart or use the slider to see individual months.',
    g: {
      senAd: 'Interest rate scenario', araAd: 'Time range', ara: ['Since 2020', 'Since 2013'],
      sen: { baz: ['Baseline', '28.19%'], iyimser: ['Optimistic', '21%'], kotumser: ['Pessimistic', '35%'] },
      milyon: (v) => `${(v / 1e6).toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} million`,
      t2027: 'sales forecast for 2027', fark: (n, art) => `${n}% ${art ? 'above' : 'below'} the baseline`, faiz: 'assumed policy rate at the end of 2027',
      kaydir: 'Pick a month', ipucu: 'Pick a month to see its value here.', adet: 'homes', gercek: 'actual', tahmin: 'forecast', bant: '80% forecast range',
      araligi: (a, b) => `forecast, likely range ${a} – ${b}`, alt: 'Chart of monthly housing sales (thousands): actual sales and the forecast to October 2028 for the chosen scenario',
    },
    problemH: 'Problem',
    problem: 'Housing sales swing sharply with interest rates, inflation and sudden shocks: 45 thousand in April 2020, 265 thousand in December 2025. The question was: how accurately can the next two years be forecast from past sales and economic indicators?',
    nasilH: 'How I did it',
    nasil: [
      ['Data', 'I combined TurkStat\'s monthly sales by province with central bank data (mortgage rate, CPI, dollar rate, house price index) and Google searches for "satılık daire" (flat for sale): 81 provinces × 166 months.'],
      ['Test', 'I tested every model on the same 36 months (November 2022 – October 2025), which none of them had seen in training.'],
      ['Improvement', 'I tried 78 methods. What really raised the score was the "real monthly instalment": the inflation-adjusted payment on a 120-month mortgage.'],
      ['Final model', 'The average of SARIMAX and UCM (unobserved components model), both using the instalment, and an XGBoost model trained on all 81 provinces.'],
    ],
    modelH: 'Model comparison', model: 'Model', egitim: 'Training R²', test: 'Test R²', hata: 'Monthly error',
    adlar: { naif: 'Naive (repeat last year)', mlr: 'Linear regression', ilk: 'First combined model', son: 'Final combined model' },
    modelNot: 'The closer test R² is to 1, the closer the forecast is to reality. Random Forest scored 0.999 in training but fell to 0.416 in the test: it memorised the data instead of learning from it.',
    shapH: 'What affects sales the most?', shapNot: 'Shares measured with SHAP analysis in the XGBoost model (rounded).',
    shap: ['Mortgage rate', 'Google searches', "Last year's change", 'Calendar (workdays, holidays)', 'Shocks (pandemic, earthquake)', 'CPI and exchange rate', 'Province size'],
    sonucH: 'Results and limits',
    sonuc: [
      'The final model makes 57% less error than the naive method, which simply repeats last year.',
      'When the real monthly instalment rises by 10%, sales fall by about 3.7%.',
      'Because 78 methods were tried on the same 36 months, 0.78 is slightly optimistic. On the last 12 months, never used in the selection, R² was 0.79 and the monthly error 11.7%.',
    ],
    yuzde: (v) => `${v.toLocaleString('en')}%`, yuzde1: (v) => `${v.toLocaleString('en', { minimumFractionDigits: 1 })}%`, r2: (v) => v.toLocaleString('en', { minimumFractionDigits: 3 }),
    kaynak: 'Data: TurkStat, CBRT EVDS, Google Trends. Baseline scenario: CBRT Survey of Market Participants, November 2026.',
  },
  ja: {
    sayilar: [['168万件', '2027年の販売予測'], ['0.78', 'テストR²(最初のモデルは0.64)'], ['9.0%', '月次の平均誤差'], ['13,446', '県×月の観測数']],
    kesfetH: '予測を見てみる',
    kesfet: '金利シナリオを切り替え、グラフ上を動かすかスライダーを使って各月の値を確認できます。',
    g: {
      senAd: '金利シナリオ', araAd: '期間', ara: ['2020年以降', '2013年以降'],
      sen: { baz: ['基本', '28.19%'], iyimser: ['楽観', '21%'], kotumser: ['悲観', '35%'] },
      milyon: (v) => `${Math.round(v / 1e4)}万件`,
      t2027: '2027年の販売予測', fark: (n, art) => `基本シナリオより${n}%${art ? '多い' : '少ない'}`, faiz: '2027年末の政策金利の想定',
      kaydir: '月を選ぶ', ipucu: '月を選ぶと、ここに値が表示されます。', adet: '件', gercek: '実績', tahmin: '予測', bant: '80%予測区間',
      araligi: (a, b) => `予測、想定範囲 ${a}〜${b}`, alt: '月次住宅販売のグラフ(千件):実績と、選択したシナリオでの2028年10月までの予測',
    },
    problemH: '課題',
    problem: '住宅販売は金利、インフレ、突発的なショックで大きく変動します。2020年4月は4万5千件、2025年12月は26万5千件でした。過去の販売と経済指標から、今後2年間をどこまで正確に予測できるかが問いでした。',
    nasilH: '進め方',
    nasil: [
      ['データ', 'トルコ統計局の県別月次販売に、中央銀行のデータ(住宅ローン金利、消費者物価、ドル相場、住宅価格指数)と「satılık daire(売りアパート)」のGoogle検索を組み合わせました:81県×166か月。'],
      ['テスト', 'すべてのモデルを、学習に使っていない同じ36か月(2022年11月〜2025年10月)でテストしました。'],
      ['改善', '78の手法を試しました。スコアを大きく伸ばしたのは「実質月々返済額」、つまり120か月の住宅ローンのインフレ調整後の返済額でした。'],
      ['最終モデル', '返済額の情報を使うSARIMAXとUCM(観測されない成分モデル)、そして81県のデータで学習したXGBoostの予測の平均です。'],
    ],
    modelH: 'モデルの比較', model: 'モデル', egitim: '学習R²', test: 'テストR²', hata: '月次誤差',
    adlar: { naif: 'ナイーブ(前年を繰り返す)', mlr: '線形回帰', ilk: '最初の統合モデル', son: '最終統合モデル' },
    modelNot: 'テストR²が1に近いほど、予測は実際に近くなります。ランダムフォレストは学習で0.999でしたが、テストでは0.416に下がりました。学ぶ代わりにデータを丸暗記したためです。',
    shapH: '販売に最も影響するのは?', shapNot: 'XGBoostモデルのSHAP分析で測った割合(四捨五入)。',
    shap: ['住宅ローン金利', 'Google検索', '前年の変化', 'カレンダー(営業日、祝日)', 'ショック(パンデミック、地震)', '消費者物価と為替', '県の規模'],
    sonucH: '結果と限界',
    sonuc: [
      '最終モデルの誤差は、前年をそのまま繰り返すナイーブ法より57%小さくなりました。',
      '実質月々返済額が10%上がると、販売は約3.7%減ります。',
      '78の手法を同じ36か月で試したため、0.78はやや楽観的です。選択に使わなかった直近12か月では、R²は0.79、月次誤差は11.7%でした。',
    ],
    yuzde: (v) => `${v.toLocaleString('ja')}%`, yuzde1: (v) => `${v.toLocaleString('ja', { minimumFractionDigits: 1 })}%`, r2: (v) => v.toLocaleString('ja', { minimumFractionDigits: 3 }),
    kaynak: 'データ:トルコ統計局、トルコ中央銀行EVDS、Google Trends。基本シナリオ:トルコ中央銀行 市場参加者調査、2026年11月。',
  },
};

export default function KonutDetay() {
  const dil = useDil();
  const m = METIN[dil] || METIN.tr;
  const t = (k) => ceviri(k, dil);
  return (
    <>
      <div className="page-head rv">
        <p className="yildiz-rozet duz"><YildizIkon />{t('kp.star')}</p>
        <p className="eyebrow">{t('kp.label')}</p>
        <h1>{t('kp.h')}</h1>
        <p>{t('kp.d')}</p>
      </div>
      <div className="stats dortlu rv">{m.sayilar.map(([a, b], i) => <div key={i}><b>{a}</b><span>{b}</span></div>)}</div>

      <section className="card detay rv"><h2>{m.kesfetH}</h2><p className="soluk">{m.kesfet}</p><KonutGrafigi m={m.g} dil={dil} /></section>

      <section className="card detay rv"><h2>{m.problemH}</h2><p>{m.problem}</p></section>

      <section className="card detay rv">
        <h2>{m.nasilH}</h2>
        <ol className="adimlar">{m.nasil.map(([a, b], i) => <li key={i}><b>{a}</b><span>{b}</span></li>)}</ol>
      </section>

      <section className="card detay rv">
        <h2>{m.modelH}</h2>
        <div className="tablo-kap">
          <table className="tbl modeller">
            <thead><tr><th scope="col">{m.model}</th><th scope="col" className="sayi">{m.egitim}</th><th scope="col">{m.test}</th><th scope="col" className="sayi">{m.hata}</th></tr></thead>
            <tbody>
              {MODELLER.map(([ad, e, r, h]) => (
                <tr key={ad} className={ad === 'son' ? 'son' : undefined}>
                  <th scope="row">{m.adlar[ad] || ad}</th><td className="sayi">{m.r2(e)}</td>
                  <td><span className="cubuk"><i style={{ width: `${Math.max(0, r) * 100}%` }} /></span><span className="r2">{m.r2(r)}</span></td>
                  <td className="sayi">{m.yuzde1(h)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="soluk">{m.modelNot}</p>
      </section>

      <section className="card detay rv">
        <h2>{m.shapH}</h2>
        <ul className="etki">{SHAP.map((v, i) => <li key={i}><span>{m.shap[i]}</span><span className="cubuk"><i style={{ width: `${(v / SHAP[0]) * 100}%` }} /></span><b>{m.yuzde(v)}</b></li>)}</ul>
        <p className="soluk">{m.shapNot}</p>
      </section>

      <section className="card detay rv">
        <h2>{m.sonucH}</h2>
        <ul>{m.sonuc.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <ul className="tags"><li className="tag">Python</li><li className="tag">XGBoost</li><li className="tag">SARIMAX</li><li className="tag">SHAP</li><li className="tag">Streamlit</li><li className="tag">PySpark</li></ul>
        <p className="soluk">{m.kaynak}</p>
      </section>
    </>
  );
}
