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

## Arayüz denetimi

`benchmarks/interface-audit/` içindeki ayarlar ekranı Bobbin 2.0.0, Vercel Web Design Guidelines ve Buttonkite 3.0.0 ile ayrı oturumlarda incelendi. Her biri aynı 11 kusuru tespit etti. Bunlara dar ekranda taşma, yakınlaştırma kısıtı, klavye odağı, erişilemeyen tema seçimi, gizli odak durağı, gerçek kayıt eksikliği ve yarışan kayıt yanıtları dahil.

Buttonkite düşük kontrastı iki ayrı metin rolü için 2,539:1 ve 3,678:1 olarak ölçtü. Bu değerler paket içindeki kontrast aracıyla doğrulandı. Yanıt sırasının bozulmasını gecikmeler üzerinden tekrar edilebilir biçimde tarif etti ve hem sunucu yazma sırasını hem de ekrandaki bildirimi ele aldı. Bu senaryo kaynak kodu üzerinden incelendi.

## Tasarım brief’leri

`benchmarks/design/workspace-brief.md` 18 kayıtlı bir tamir atölyesinin masaüstü ve 320 px düzenini kapsar. Bobbin, Anthropic Frontend Design ve Buttonkite aynı brief’le denendi. Üçü de atölyenin fiziksel malzemelerinden görsel yön çıkardı ve dar ekran için ayrı akış tanımladı.

İlk Buttonkite çıktısı, ağ kesintisi sırasında yerelde yazılan taslağı sunucuya kaydedilmiş durumdan ayırdı. Kayıt başka yerde değişmişse yeniden bağlanınca taslağı koruyup inceleme önerdi. Anthropic çıktısı renk, yazı tipi ve masaüstü ölçüsü açısından daha somuttu. Bunun üzerine Buttonkite’ın tasarım referansına teslimde somut değerler verme kuralı eklendi. Yeniden denemede Buttonkite dört renk değeri, iki tipografi rolü, masaüstü sütun ölçüsü, 320 px yerleşim, odak aktarımı ve kayıt çakışması davranışı verdi.

`benchmarks/design/brief.md` mobil sinema rezervasyonu senaryosunu ve değerlendirme ölçütlerini içerir. İlk denemede iki sürüm de mekâna özgü bir görsel yön ve tükenen seans için toparlanma akışı üretti. 2.0.0 çıktısı sunucu onaylı rezervasyon süresini ve sonucu belirsiz ödeme denemesini daha açık ele aldı. Önceki çıktı gece yarısı tarih sınırı ve yüksek zoom için daha ayrıntılıydı.

## Tek dosyalık HTML/CSS

`benchmarks/design/plain-web-brief.md` 3.1.0 için tek dosyalık çevrimdışı sayfa görevini içerir. Bir agent oturumunda oluşturulan örnekte üç oturum doğrudan HTML’de bulunuyordu. Kaynak kontrolünde harici kaynak yolu bulunmadı. Yerel bağlantı, etiketli radyo seçimleri ve yerleşik `details` bölümü doğrulandı. JavaScript, simüle edilmiş DOM üzerinde Tümü → Cuma → Cumartesi → Tümü akışında gösterilen kartları ve durum metnini doğru güncelledi. Bu koşuda tarayıcı render’ı ve gerçek klavye etkileşimi ölçülmedi.

Karşılaştırma koşul başına tek bir oturuma dayanıyor. Tasarım çıktıları tasarım tarifleriydi. Görsel sonuç, token kullanımı ve tarayıcı performansı için ayrı ölçümler gerekir. Yeni bir karşılaştırmada aynı model, görev ve başlangıç koşullarını kullan. Çalışma süresi ve token maliyeti isteniyorsa onları görev doğruluğundan ayrı kaydet. [OpenAI skill değerlendirme yöntemi](https://developers.openai.com/blog/eval-skills)
