# Benchmark çalıştırma ve yorumlama

## Streaming state

`benchmarks/chat-session/` altında görev metni, hata içeren başlangıç dosyası ve Node sözleşme testi bulunur. Her koşul için başlangıç dosyasının temiz bir kopyasını kullan. Önce agent’ı kendi görevinde çalıştır, ardından aday dosyayı değerlendir.

```sh
npm run benchmark -- /absolute/path/to/chat-session.mjs
```

2.0.0 geliştirmesi sırasında aynı görev iki ayrı agent oturumunda önceki ve yeni skill ile çalıştırıldı. Kullanıcı akışı ve transport sözleşmesi aynıydı. Harici test koşucusu iki çıktıyı da aynı dokuz kontrolle değerlendirdi.

| Çıktı | Geçen kontrol |
| --- | --- |
| Hata içeren başlangıç kodu | 2/9 |
| Önceki skill ile üretilen çözüm | 9/9 |
| 2.0.0 ile üretilen çözüm | 9/9 |

Kontroller farklı konuşmaların taslaklarını, eski callback’leri, Stop sonrası yeniden başlatmayı ve senkron callback sıralamasını kapsar.

## UI/UX

`benchmarks/design/brief.md` mobil sinema rezervasyonu senaryosunu ve değerlendirme ölçütlerini içerir. İlk denemede iki sürüm de mekâna özgü bir görsel yön ve tükenen seans için toparlanma akışı üretti. 2.0.0 çıktısı sunucu onaylı rezervasyon süresini ve sonucu belirsiz ödeme denemesini daha açık ele aldı. Önceki çıktı gece yarısı tarih sınırı ve yüksek zoom için daha ayrıntılıydı.

Bu çalışmalar tek birer görev denemesidir. Model kalitesi, token kullanımı ve tarayıcı performansı için ayrı ölçümler gerekir. Yeni bir karşılaştırmada aynı model, görev ve başlangıç koşullarını kullan. Çalışma süresi ve token maliyeti isteniyorsa onları görev doğruluğundan ayrı kaydet. [OpenAI skill değerlendirme yöntemi](https://developers.openai.com/blog/eval-skills)
