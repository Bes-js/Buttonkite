# Mimari ve geliştirme

`skills/frontend-engineering/` portable skill’in tek kaynak dizinidir. `SKILL.md` görevin kapsamını belirler. Referanslar konuya göre okunur. Eklenti, build ve benchmark dosyaları bu çalışma akışının dışında kalır.

| Dizin | Sorumluluk |
| --- | --- |
| `skills/frontend-engineering/` | Ortak giriş dosyası, on teknik referans ve Codex skill arayüzü bilgileri |
| `.blocks/` | Tasarım, geliştirme, inceleme ve performans iş akışlarının kaynak tanımları |
| `agents/` | Claude Code ve Cursor için UI/UX, state ve performans inceleyicileri |
| `.codex/agents/` | Ortak agent profillerinden üretilen Codex TOML dosyaları |
| `commands/` | İş akışı tanımlarından üretilen Claude Code ve Cursor komutları |
| `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/` | Platforma özel plugin manifestleri |
| `.agents/plugins/` | Codex için yerel plugin kataloğu |
| `engine/` | Komut ve profil üretimi, tutarlılık kontrolü ve deterministik paketleme |
| `benchmarks/` | Streaming state görev koşucusu ve UI/UX değerlendirme senaryosu |
| `deploy/`, `dist/` | Yerel paketleme girişi ve sürümlü portable, plugin, Codex profil çıktıları |
| `.github/workflows/` | Yapı doğrulaması ve paket testleri için CI |

## Değişiklik yapma

Node.js 20 veya üzeri build ve benchmark çalıştırmak için yeterli. İş akışını `.blocks/workflows.json`, agent uzmanlığını `agents/`, frontend kurallarını `skills/frontend-engineering/` altında düzenle. Ardından kaynak ile çıktının eşleştiğini doğrula.

```sh
npm run generate
npm run check
npm test
npm run build
```

`npm run plan -- performance` ilgili iş akışını ve başlangıç referanslarını gösterir. `npm run build` `dist/` altında sürüm ve içerik özetiyle adlandırılan bir klasör üretir. Aynı girdiler aynı paket yolunu verir. `release.json` her dosyanın SHA-256 özetini içerir. Sürüm değiştiğinde `package.json` ve üç plugin manifestindeki sürümleri birlikte güncelle.

Mimari karşılaştırma için [Caveman reposu](https://github.com/JuliusBrussee/caveman) ve [Caveman ürün katmanları](https://docs.caveman.so/caveman/product-model).
