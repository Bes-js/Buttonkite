# Yerel kurulum

Bir projede portable skill veya native plugin yolunu seç. Her ikisini aynı anda eklemek aynı skill’in iki kez listelenmesine yol açabilir.

## Portable skill CLI

Node.js 20+ gerekir. `buttonkite init --ai codex`, skill’i geçerli projenin `.agents/skills/buttonkite/` dizinine kurar. `--project /path/to/project` başka bir proje seçer, `--global` kullanıcı kapsamını seçer ve `--dry-run` hedefi yazmadan gösterir. `--ai all` ortak dizinleri tekilleştirir. `buttonkite update --ai codex` yeni CLI paketinde yer alan skill dosyalarını aynı kuruluma uygular. Manuel veya değiştirilmiş bir kurulum bulunduğunda CLI onu korur. Paket ve kaynak komutları [README.md](../README.md) içinde yer alır.

## Claude Code

```sh
claude --plugin-dir /absolute/path/to/plugin
```

`plugin` yerine build sonucundaki `plugin/` dizinini veya bu deponun kökünü ver. `/buttonkite:frontend-build` komutuyla başlayabilirsin. Plugin yapısını `claude plugin validate /absolute/path/to/plugin` ile kontrol et. Proje tabanlı portable kullanım için `skills/buttonkite/` klasörünü `.claude/skills/` altına kopyala. [Claude Code plugin manifesti](https://code.claude.com/docs/en/plugins/manifest-reference)

## Codex

Portable kurulum için `buttonkite init --ai codex` çalıştır veya skill klasörünü hedef projenin `.agents/skills/` dizinine kopyala. `$buttonkite` ile çağır. Uzman profilleri için kaynak `.codex/agents/` veya release içindeki `codex-project/.codex/agents/` dosyalarını aynı konuma ekle.

Native plugin için kaynak checkout’u veya release içindeki `plugin/` dizinini katalog olarak ekle:

```sh
codex plugin marketplace add /absolute/path/to/plugin
codex plugin add buttonkite@buttonkite-local
```

Yerel bir kataloğu başka bir projeye taşırsan `source.path` değerini katalog projesinin köküne göre belirt. [Codex plugin paketleme ve yerel kataloglar](https://developers.openai.com/plugins/build/plugins) · [Codex uzman agent profilleri](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Cursor

Portable skill için `.agents/skills/` kullan. Cursor formatında native plugin’i yerel olarak denemek için release içindeki `plugin/` klasörünü `~/.cursor/plugins/local/buttonkite/` olarak kopyala. Skill, komutlar ve inceleyici profilleri `.cursor-plugin/plugin.json` üzerinden yüklenir. [Cursor plugin referansı](https://cursor.com/docs/reference/plugins)

## Diğer araçlar

OpenCode ve Gemini CLI için `.agents/skills/`, VS Code içindeki GitHub Copilot için `.github/skills/` kullanılabilir. Agent Skills formatını destekleyen diğer araçlarda `buttonkite` klasörünü ilgili aracın dokümante ettiği skill dizinine kopyala. [OpenCode skills](https://opencode.ai/docs/skills/) · [Gemini CLI skills](https://geminicli.com/docs/cli/using-agent-skills/) · [VS Code skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
