# Taal Saathi · Tabla & tanpura for riyaz

A free, open-source tabla and tanpura for Hindustani music practice. It runs in any browser, installs like an app, and works offline.

**Live:** https://taal-saathi.vercel.app

## What it does

- **Real tabla in 14 taals**: Teentaal, Ektaal, Jhaptaal, Rupak, Aada Chautaal, Keherwa, Dadra, Jhoomra, Tilwada, Deepchandi, Dhamar, Chautaal, Sooltaal and Tevra, with thah, dugun and chaugun laykari.
- **Tuned to you**: pick Sa (C to B) with ±50 cent fine tuning, or tap **Match my Sa** and play your Sa for three seconds.
- **Raga-aware tanpura**: choose from 53 ragas and the tanpura's first string follows (Pa, Ma, Ni or Dha), or set it yourself.
- **Laya journey**: the tempo rises from your current laya to a target over a set number of cycles, always changing on sam.
- **Count-in, accents and presets**: one cycle of ticks before the tabla enters; tap any matra to emphasise or soften it; save your usual raga, taal, tempo and Sa.
- **Hands-free**: Bluetooth page-turner pedals work (Page Down plays or pauses, Page Up adds 5 BPM), and the screen stays awake while playing.
- **Clap trainer**: clap on tali and wave on khali; every clap is scored against the audio clock to the millisecond.

## How it works

One static `index.html` with no build step and no dependencies. Timing comes from a Web Audio lookahead scheduler on the audio clock. The tabla uses two consistently tuned sets of recorded strokes, chosen by measured pitch and resampled to your Sa; strokes rotate between takes so the theka doesn't sound mechanical. The tanpura is synthesized. A service worker caches everything for offline use.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Contributing

Thekas live in `taalSource` and ragas in `ragas` inside `index.html`. Corrections from musicians are very welcome: open an issue with the theka or raga and a reference.

## Credits

Tabla stroke recordings come from [Naad](https://github.com/oormicreations/naad) by Oormi Creations, under the MIT licence (see `THIRD_PARTY_NOTICES.md`). Started at Codex Community Live, Pune.

## Licence

MIT
