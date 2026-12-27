# Tanıtım malzemeleri (Aşama 40)

Okul dışında tanıtım için hazır dosyalar. Sitenin kendisine eklenmez; sadece bu klasörde durur.

## Hazır dosyalar (`out/`)

| Dosya | Ne için? |
|---|---|
| `gonderi-1-test-merkezi.png` … `gonderi-5-menti-gizlilik.png` | Instagram kare gönderi (1080×1080) |
| `hikaye-1-genel.png`, `hikaye-2-nasil-baslanir.png` | Instagram / WhatsApp hikâye (1080×1920) |
| `sunum.pdf` | 8 sayfalık sunum (16:9, Türkçe); son sayfada siteyi açan QR kod |
| `mesajlar.md` | Hazır mesajlar (Türkçe ve İngilizce): kısa tanıtım, okul idaresi / MEM yazısı, eTwinning, soru denetimine katkı çağrısı |
| `facts.json` | Görsellerde kullanılan sayılar (test bunlara bakar) |

## Kurallar

- Sayılar elle yazılmaz: `promo-content.ts` soruları, desteleri ve sözlüğü sitenin kodundan sayar.
- Okul adı, öğrenci adı ya da fotoğraf yok; "Bir okulun AI Kulübü". "… onaylı" yazılmaz.
- Zamanla eskiyen bilgi yok (ör. "LGS’ye N gün kaldı").
- Ekran görüntüleri kayıtsız bir tarayıcıda, sabit bir tarihte (12 Ocak 2027, yılbaşı teması kapalı) açık temada alınır;
  çalışma planında sitenin kendi "örnek plan"ı kullanılır.

## Yeniden yapmak (sorular veya desteler değişince)

`tests/model/stage40-model.test.ts`, sayılar değişince "promo/out is out of date" diye hata verir. O zaman:

```bash
pnpm install
cd artifacts/ai-exam-survival
PORT=4180 BASE_PATH=/ pnpm run build
PORT=4180 BASE_PATH=/ pnpm run serve &      # siteyi 4180'de açar
cd ../..
node promo/make-promo.cjs http://127.0.0.1:4180
```

İstenirse sunumun her sayfası ayrıca resim olarak da yapılabilir: `PROMO_PREVIEW=/bir/klasör node promo/make-promo.cjs …`.
QR kod için `qrcode`, testte okumak için `jsqr` kullanılır (ikisi de yalnızca geliştirme aracı, siteye girmez).
