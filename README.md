# vibe-mods

Tiny, useless, very fun mods for Claude Code.

## taskmaster-whip

While Claude works, a boss in sunglasses cracks the whip at a tiny robot stuck at its laptop. Hit **WHIP!** and it gets worse.

![calm](docs/calm.png)
![overheating](docs/overheating.png)
![rock bottom](docs/rock-bottom.png)

- Shows up above the prompt box only while Claude is working, gone when the turn ends.
- **WHIP!** (or `w`) cracks it right away. Every hit speeds it up and makes the lines worse.
- Count resets on every new prompt.

| Whips | Boss | Robot |
|---|---|---|
| 0–2 | faster.. | ugh okay okay / on it, boss / typing typing.. / yes chef |
| 3–5 | chop chop! | my tokens hurt |
| 6–9 | FASTER!! | I'm just a little guy |
| 10–14 | demo's in 5 min!! | I want to talk to HR (overheating) |
| 15–19 | SHIP IT!!! | skipping the tests!! |
| 20+ | SHIP IT!!! | `git push --force..` |

It only draws. No network, no files, no model calls, no prompt changes, zero extra tokens.

## Install

In Claude Code:

```
/plugin install taskmaster-whip --marketplace Bril22/vibe-mods
```

From a terminal:

```bash
claude plugin install taskmaster-whip --marketplace Bril22/vibe-mods
```

Desktop app: **+ → Plugins → Add marketplace**, enter `Bril22/vibe-mods`, then install **taskmaster-whip**.

Already have a session open? Run `/reload-plugins` in it.

Mods are an early-access Claude Code feature, so an update can break things.

## Uninstall

```bash
claude plugin uninstall taskmaster-whip@vibe-mods
```

## Contributing

Ideas and new mods are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md). This is a just-for-fun repo: PRs get reviewed and merged by the maintainer only.

## License

[MIT](LICENSE) © 2026 Bril

Not affiliated with, endorsed by, or sponsored by Anthropic. Claude and Claude Code are trademarks of Anthropic, PBC, named here only to say what this works with. All characters and art in this repo are original.
