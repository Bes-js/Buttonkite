# Mimari ve geliştirme

`skills/buttonkite/` portable skill’in tek kaynak dizinidir. `SKILL.md` görev başına ilk okunacak rehberi gösterir. CSS taşmasında CSS yerleşimi, tek HTML dosyasında statik teslimin ilgili bölümü, denetimde arayüz denetimi ve React performansında React performans rehberi ilk başvurudur. Ek bir rehber, mevcut kaynak belirli bir kararı karşılamadığında açılır. İş akışlarının tamamı kapsamlı işler için `workflows.md` içinde bulunur.

3.1.0’da referans sayısı 12’den 16’ya çıkarken ana dosya 4.750 bayttan 3.222 bayta indi. Ölçüm Git’teki önceki dosya ile yeni `SKILL.md`’nin UTF-8 boyutunu karşılaştırıyor. Ajanın okuduğu toplam bağlam görevin açtığı bölümlere bağlı.

| Dizin | Sorumluluk |
| --- | --- |
| `skills/buttonkite/` | Ortak giriş dosyası, on yedi teknik referans, kontrast aracı ve Codex skill arayüzü bilgileri |
| `skills/buttonkite/data/` | Diskte duran aranabilir veri: stil, kural, palet, font, UX, stack, React, grafik, hareket ve ikon (`.psv`, `|` ile ayrılmış) |
| `skills/buttonkite/scripts/` | `search.mjs` (BM25 arama), `lint-html.mjs` (statik denetim), `check-page.mjs` (Playwright ile tarayıcı kanıtı), `contrast.mjs` |
| `.blocks/` | Tasarım, geliştirme, iyileştirme, inceleme ve performans iş akışlarının kaynak tanımları |
| `agents/` | Claude Code ve Cursor için UI/UX, state ve performans inceleyicileri |
| `.codex/agents/` | Ortak agent profillerinden üretilen Codex TOML dosyaları |
| `commands/` | İş akışı tanımlarından üretilen Claude Code ve Cursor komutları |
| `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/` | Platforma özel plugin manifestleri |
| `.agents/plugins/` | Codex için yerel plugin kataloğu |
| `engine/` | Komut ve profil üretimi, tutarlılık kontrolü ve deterministik paketleme |
| `bin/` | Paketteki portable skill’i seçilen agent dizinine kuran ve güncelleyen CLI |
| `benchmarks/` | Streaming state sözleşme testi, arayüz denetimi, React performans incelemesi, tasarım senaryoları ve tekrarlı koşuları puanlayan `eval/` |
| `deploy/`, `dist/` | Yerel paketleme girişi ve sürümlü portable, plugin, Codex profil çıktıları |
| `.github/workflows/` | Yapı doğrulaması ve paket testleri için CI |

## Değişiklik yapma

Node.js 20 veya üzeri build ve benchmark çalıştırmak için yeterli. İş akışını `.blocks/workflows.json`, agent uzmanlığını `agents/`, frontend kurallarını `skills/buttonkite/` altında düzenle. Ardından kaynak ile çıktının eşleştiğini doğrula.

```sh
npm run generate
npm run check
npm test
npm run build
```

`npm run plan -- performance` ilgili iş akışını ve başlangıç referanslarını gösterir. `npm run build` `dist/` altında sürüm ve içerik özetiyle adlandırılan bir klasör üretir. Aynı girdiler aynı paket yolunu verir. `release.json` her dosyanın SHA-256 özetini içerir. Sürüm değiştiğinde `package.json` ve üç plugin manifestindeki sürümleri birlikte güncelle.

`npm pack --pack-destination ./dist` CLI’ı ve ortak skill’i tek `.tgz` dosyasında paketler. CLI her yönetilen kurulumda dosya özetini kaydeder. Güncelleme önce mevcut kopyayı doğrular ve paket içeriğini geçici bir dizinde hazırlar. [Kurulum](install.md)

Mimari karşılaştırma için [Caveman reposu](https://github.com/JuliusBrussee/caveman) ve [Caveman ürün katmanları](https://docs.caveman.so/caveman/product-model).
