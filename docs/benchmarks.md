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

## Buttonkite 3.2.0 karşılaştırması

İki yeni görev için önce ölçütler tanımlandı. Her koşul ayrı bir agent oturumunda aynı görev ve aynı dosyayla çalıştırıldı. Sadece seçilen skill değişti. Çıktılar kaynak konumu, etkisi, düzeltmesi ve doğrulama önerisi üzerinden puanlandı.

| Senaryo | Buttonkite 3.1.0 | İlgili Vercel skill’i | Buttonkite 3.2.0 |
| --- | --- | --- | --- |
| Vardiya devri arayüz denetimi | 11/11 | Web Design Guidelines 11/11 | **11/11** |
| Next.js dashboard performans incelemesi | 10/10 | React Best Practices 10/10 | **10/10** |

Vardiya devri görevinde yerleşik `details`, etiketli arama, görünür odak ve kayıt bildirim alanı geçerli kontroller olarak bırakıldı. Buttonkite 3.2.0 saklama alanı engellendiğinde kurulumun durabileceğini, başarısız kayıtta taslağın kaybolduğunu, arama yanıtlarının sırasının bozulabileceğini ve silinen bir tetikleyiciye dönmeye çalışmak yerine odağın yaşayan bir kontrole taşınması gerektiğini belirtti. [Denetim görevi ve ölçütleri](../benchmarks/interface-audit/advanced-brief.md)

React görevinde üç koşul da bağımsız isteklerin sırasını, Suspense sınırını, grafik paketini, istemciye gönderilen alanları, görüntüleyiciye özel cache’i, liste filtrelemesini, eskimiş arama yanıtlarını ve kararlı satır kimliğini kapsadı. 3.2.0 ayrıca yalnızca grafik için gereken saat dilimi verisini dashboard kabuğunun kritik yolundan çıkarmayı ve uzun senkron aramayı yeniden render maliyetinden ayrı ölçmeyi önerdi. [React görevi ve ölçütleri](../benchmarks/react-performance/brief.md)

Puanlar senaryo başına tek kaynak incelemesinden geliyor. Fixture’daki süreler ve boyutlar görev girdileridir. Tarayıcı hızı ve gerçek klavye davranışı için çalışma zamanı ölçümü gerekir.

## Buttonkite 3.3.0 bağlam ve regresyon kontrolü

GPT-6 Luna `medium` ile yapılan 3.2.0 CLI koşusunda Buttonkite, arayüz denetiminde 7/11 ve React incelemesinde 9/10 aldı. Aynı koşuda Vercel araçları sırasıyla 6/11 ve 6/10 aldı. Buttonkite denetim ve HTML üretiminde sekizer ek rehber açtı. Bu iki görevde CLI girdi token sayaçları ilgili rakibin %55 ve %101,5 üzerindeydi. React incelemesinde %31,9 altındaydı. Bu sayaçlar önbellekten gelen girdileri de içerir.

3.3.0 görev başına bir başlangıç rehberi seçiyor. Arayüz denetiminde form düğmesi türü, bekleyen kayıt sırasında yeniden gönderim, modal sonrasındaki odak ve otomatik hareket için ayrı kanıt aranıyor. React incelemesinde uzun senkron arama saptandığında girişten ayrılacak ilk adım somut olarak seçiliyor. Tek dosyalık HTML rehberi filtrelenen kartlarda CSS gizleme kuralını, görünür sonuç sayısını ve kısa durum bildirimini kapsıyor.

Bağımsız 3.3.0 kontrolünde denetim 11/11, React incelemesi 10/10 aldı. Her biri bir ek rehber açtı. Bu sonuçlar farklı yürütme koşullarından gelir. Token ve süre karşılaştırması için aynı Codex CLI model ayarlarıyla yeni bir koşu gerekir.

Yeni HTML çıktısında filtrelenen satırların `display: grid` tanımını geçersiz kılan `.session[hidden]` kuralı kaynakta doğrulandı. Önceki Luna koşusunun iki HTML çıktısında da bu kural eksikti. Yeni örnek tek dosyaydı, durum bölgesi filtre sonucunu bildiriyordu ve simüle edilmiş DOM’da Tümü → Cuma → Cumartesi → Tümü sayıları 3 → 1 → 2 → 3 çıktı. Bu kontrol kaynak ve JavaScript düzeyindedir. Tarayıcıda hesaplanan stil ve gerçek klavye etkileşimi henüz ölçülmedi.

## Tasarım brief’leri

`benchmarks/design/workspace-brief.md` 18 kayıtlı bir tamir atölyesinin masaüstü ve 320 px düzenini kapsar. Bobbin, Anthropic Frontend Design ve Buttonkite aynı brief’le denendi. Üçü de atölyenin fiziksel malzemelerinden görsel yön çıkardı ve dar ekran için ayrı akış tanımladı.

İlk Buttonkite çıktısı, ağ kesintisi sırasında yerelde yazılan taslağı sunucuya kaydedilmiş durumdan ayırdı. Kayıt başka yerde değişmişse yeniden bağlanınca taslağı koruyup inceleme önerdi. Anthropic çıktısı renk, yazı tipi ve masaüstü ölçüsü açısından daha somuttu. Bunun üzerine Buttonkite’ın tasarım referansına teslimde somut değerler verme kuralı eklendi. Yeniden denemede Buttonkite dört renk değeri, iki tipografi rolü, masaüstü sütun ölçüsü, 320 px yerleşim, odak aktarımı ve kayıt çakışması davranışı verdi.

`benchmarks/design/brief.md` mobil sinema rezervasyonu senaryosunu ve değerlendirme ölçütlerini içerir. İlk denemede iki sürüm de mekâna özgü bir görsel yön ve tükenen seans için toparlanma akışı üretti. 2.0.0 çıktısı sunucu onaylı rezervasyon süresini ve sonucu belirsiz ödeme denemesini daha açık ele aldı. Önceki çıktı gece yarısı tarih sınırı ve yüksek zoom için daha ayrıntılıydı.

## Tek dosyalık HTML/CSS

`benchmarks/design/plain-web-brief.md` 3.1.0 için tek dosyalık çevrimdışı sayfa görevini içerir. Bir agent oturumunda oluşturulan örnekte üç oturum doğrudan HTML’de bulunuyordu. Kaynak kontrolünde harici kaynak yolu bulunmadı. Yerel bağlantı, etiketli radyo seçimleri ve yerleşik `details` bölümü doğrulandı. JavaScript, simüle edilmiş DOM üzerinde Tümü → Cuma → Cumartesi → Tümü akışında gösterilen kartları ve durum metnini doğru güncelledi. Bu koşuda tarayıcı render’ı ve gerçek klavye etkileşimi ölçülmedi.

Karşılaştırma koşul başına tek bir oturuma dayanıyor. Tasarım çıktıları tasarım tarifleriydi. Görsel sonuç, token kullanımı ve tarayıcı performansı için ayrı ölçümler gerekir. Yeni bir karşılaştırmada aynı model, görev ve başlangıç koşullarını kullan. Çalışma süresi ve token maliyeti isteniyorsa onları görev doğruluğundan ayrı kaydet. [OpenAI skill değerlendirme yöntemi](https://developers.openai.com/blog/eval-skills)
