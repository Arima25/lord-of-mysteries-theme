# Hooded Seer — a mystery-horror theme for Claude

![Hooded Seer backdrop: a faceless hooded figure holding a glowing orb in a dark, starry night](docs/preview.png)

*Backdrop preview (still frame; in the app the stars twinkle, fog drifts and the figure blinks).*

The backdrop follows your local time: night (with a dim red moon), dusk, pre-dawn and overcast day.

![The four time-of-day backdrops: night, dusk, pre-dawn and day](docs/preview-times.png)

A dark theme for the Claude desktop app. An original, faceless hooded figure stands in the lower-right corner, holding a glowing orb, while fog drifts and stars flicker slowly. Every so often the figure blinks — and sometimes something else in the dark is watching too.

暗色神秘恐怖主题：右下角是一个原创的无脸兜帽观测者，手托发光水晶球，雾气缓慢流动，星光闪烁。偶尔，黑暗里还有别的东西在看着你。

## Features

- **Colors** — midnight-blue surfaces, cold-gold accent, dark mode only
- **Animated backdrop** — pure-vector scene with slow, non-flashing motion (reduced-motion friendly)
- **Message style** — gold-edged user bubbles, dark parchment-like replies, serif headings
- **Time of day** — the scene shifts between night, dusk, pre-dawn and day by your local clock (checked every 10 minutes)
- **Status messages** — while Claude works, the status line shows lines like "The seer is watching…"
- **Sound** — low ambient hum with distant chimes, plus cues for send, done, error and more (press the speaker in the session title bar to turn it on)

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install hooded-seer --marketplace Arima25/lord-of-mysteries-theme
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install hooded-seer --marketplace Arima25/lord-of-mysteries-theme
```

In the desktop app: click **+** next to the prompt box → **Plugins** → **Add marketplace** with `Arima25/lord-of-mysteries-theme` → **Add plugin**.

## Other apps

### Codex (colors only)

The Codex app's official themes cover colors and fonts only, so Codex gets the palette without the backdrop or sound.

- **Codex app:** open Settings → Appearance → Dark theme → **Import**, and paste the line in [`codex/hooded-seer.codex-theme.txt`](codex/hooded-seer.codex-theme.txt).
- **Codex CLI** (syntax and diff colors): copy [`codex/hooded-seer.tmTheme`](codex/hooded-seer.tmTheme) to `~/.codex/themes/`, then add `theme = "hooded-seer"` under `[tui]` in `~/.codex/config.toml` (or pick it with `/theme`).

### DeepSeek Harness (DSH)

The [`dsh/`](dsh) folder is a DSH plugin with the palette, the animated backdrop and an ambient sound you switch on with the **○ Seer** chip beside the message box. **Ctrl+Alt+H** turns the skin on and off.

```
git clone https://github.com/Arima25/lord-of-mysteries-theme.git
dsh plugin --profile desktop add ./lord-of-mysteries-theme/dsh
```

Then fully quit and reopen DSH. Keep the cloned folder: DSH links to it.

> The DSH plugin is experimental and hasn't been tested against a live DSH install yet. Its plugin wiring follows the pattern used by [dsh-eva-skins](https://github.com/Iris-change/dsh-eva-skins) (MIT). Please open an issue if something looks off.

## Customize

- `hooks/scene.ts` — the backdrop and figure (SVG)
- `hooks/register.tsx` — colors, message style and sound
- `dsh/client/client.js` — the DSH skin (`dsh/client/scene.svg` is the backdrop without its sky)

## Notes

The figure and all artwork here are original. This is an unofficial fan-made theme inspired by the mood of mystery-horror fiction; it is not affiliated with or endorsed by any author or publisher.

## License

MIT © Arima25
