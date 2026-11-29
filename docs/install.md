# Yerel kurulum

Bir projede portable skill veya native plugin yolunu seç. Her ikisini aynı anda eklemek aynı skill’in iki kez listelenmesine yol açabilir.

## Claude Code

```sh
claude --plugin-dir /absolute/path/to/plugin
```

`plugin` yerine build sonucundaki `plugin/` dizinini veya bu deponun kökünü ver. `/frontend-engineering:frontend-build` komutuyla başlayabilirsin. Plugin yapısını `claude plugin validate /absolute/path/to/plugin` ile kontrol et. Proje tabanlı portable kullanım için `skills/frontend-engineering/` klasörünü `.claude/skills/` altına kopyala. [Claude Code plugin manifesti](https://code.claude.com/docs/en/plugins/manifest-reference)

## Codex

Portable kurulum için skill klasörünü hedef projenin `.agents/skills/` dizinine kopyala. `$frontend-engineering` ile çağır. Uzman profilleri için kaynak `.codex/agents/` veya release içindeki `codex-project/.codex/agents/` dosyalarını aynı konuma ekle. Native plugin için bu projedeki yerel katalog örneğini kullan. `source.path` değerini plugin köküne göre değil, hedef katalog projesinin köküne göre çözümle. [Codex plugin paketleme ve yerel kataloglar](https://developers.openai.com/plugins/build/plugins) · [Codex uzman agent profilleri](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Cursor

Portable skill için `.agents/skills/` kullan. Cursor formatında native plugin’i yerel olarak denemek için release içindeki `plugin/` klasörünü `~/.cursor/plugins/local/frontend-engineering/` olarak kopyala. Skill, komutlar ve inceleyici profilleri `.cursor-plugin/plugin.json` üzerinden yüklenir. [Cursor plugin referansı](https://cursor.com/docs/reference/plugins)

## Diğer araçlar

OpenCode ve Gemini CLI için `.agents/skills/`, VS Code içindeki GitHub Copilot için `.github/skills/` kullanılabilir. Agent Skills formatını destekleyen diğer araçlarda `frontend-engineering` klasörünü ilgili aracın dokümante ettiği skill dizinine kopyala. [OpenCode skills](https://opencode.ai/docs/skills/) · [Gemini CLI skills](https://geminicli.com/docs/cli/using-agent-skills/) · [VS Code skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
