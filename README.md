# Kahve Satış Raporu

Üç kahve dükkânının örnek satış verisinden günlük özet çıkaran küçük bir Node.js ve SQL projesi. Veri uydurmadır, `npm run seed` her seferinde aynısını üretir.

## Ne yapıyor

- **Günlük özet:** Ciro, ürün adedi ve geçen haftanın aynı gününe göre değişim.
- **Veri kontrolü:** Verisi gelmeyen dükkânı ve iki kez aktarılmış satışı bulur.
- **Yapay zekâya hazır metin:** Modele yalnızca toplamlar gider, müşteri telefonu gitmez.
- **Asistan cevabı testi:** Sorunun doğru cevabını SQL'den hesaplar, asistanın cevabıyla karşılaştırır.
- **API:** `GET /summary?date=2026-11-30`

## Çalıştırma

Node.js 22.13 veya üstü yeterli, ek paket yok.

```bash
npm run seed       # örnek veriyi oluştur
npm run report     # 30 Kasım özetini yaz
npm run evaluate   # asistan cevaplarını kontrol et
npm start          # API'yi aç
npm test
```

## Örnek

```
2026-11-30 satış özeti
Toplam: 8970 TL (geçen haftanın aynı gününe göre %-42.3)
Veri gelmedi: Kampüs
Tekrar aktarılan satış: 1
```

Buradaki %42'lik düşüş gerçek değil: Kampüs'ün verisi gelmemiş. Kontroller bu yüzden özetle birlikte yazılıyor.

`eval/answers.example.json` içindeki cevapları elle yazdım, ikisi bilerek yanlış. Birinde tekrar aktarılan satış iki kez sayılmış.

## Klasörler

| Yol | İçerik |
| --- | --- |
| `sql/schema.sql` | Tablolar ve görünümler |
| `src/checks.js` | Veri kontrolleri |
| `src/summary.js` | Özet ve modele gidecek metin |
| `src/evaluate.js` | Asistan cevabı testi |
| `test/` | 7 test |

## Sırada

- Özeti her sabah bir otomasyon aracıyla göndermek
- Soru setini 20 soruya çıkarmak

Geliştirirken yapay zekâ kod asistanından yararlandım.
