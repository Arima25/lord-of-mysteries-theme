# Hooded Seer — a mystery-horror theme for Claude

![Hooded Seer backdrop: a faceless hooded figure holding a glowing orb in a dark, starry night](docs/preview.png)

*Backdrop preview (still frame; in the app the stars twinkle, fog drifts and the figure blinks).*

A dark theme for the Claude desktop app. An original, faceless hooded figure stands in the lower-right corner, holding a glowing orb, while fog drifts and stars flicker slowly. Every so often the figure blinks — and sometimes something else in the dark is watching too.

暗色神秘恐怖主题：右下角是一个原创的无脸兜帽观测者，手托发光水晶球，雾气缓慢流动，星光闪烁。偶尔，黑暗里还有别的东西在看着你。

## Features

- **Colors** — midnight-blue surfaces, cold-gold accent, dark mode only
- **Animated backdrop** — pure-vector scene with slow, non-flashing motion (reduced-motion friendly)
- **Message style** — gold-edged user bubbles, dark parchment-like replies, serif headings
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

## Customize

- `hooks/scene.ts` — the backdrop and figure (SVG)
- `hooks/register.tsx` — colors, message style and sound

## Notes

The figure and all artwork here are original. This is an unofficial fan-made theme inspired by the mood of mystery-horror fiction; it is not affiliated with or endorsed by any author or publisher.

## License

MIT © Arima25
