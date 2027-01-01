# MaZuZoBuddy

Aplikacja z rodziny MaZuZo dla dzieci (ok. 5–10 lat): budowanie kumpla od środka (anatomia), ubieranie, zawody z decyzjami, dom i opieka, bajki, muzyka oraz wehikuł czasu ze słynnymi postaciami nauki, kultury i sztuki. Wszystko czytane na głos.

- Języki: angielski (domyślny) i polski – przełącznik na ekranie startowym i w ⚙️ ustawieniach dla dorosłych
- Działa offline (PWA), bez reklam, bez zbierania danych
- `index.html` – cała aplikacja
- `art.js` – malowane domki, miejsca pracy i mebelki (obrazki w środku)
- `paint.js` – malowane postacie, szkielety i ubranka (obrazki w środku); gdyby się nie wczytał, `index.html` rysuje po staremu
- `family.js`, `install.js` – wspólne pliki rodziny MaZuZo (pasek „Zainstaluj”, lista aplikacji)
- `sw.js` – praca offline (przy zmianach podbij `VERSION`)
- `PaKuBuddy.zip` – gotowy pakiet (płaski, bez podfolderów): `python3 _build_zip.py`

Adres: `https://zondelekpp-wq.github.io/PaKuBuddy/`

## School content updates

New subjects, exhibits and famous people arrive on their own: the app reads `school/packs.json` every time it starts online, keeps a copy for offline use, and marks new things with a **NEW** badge.

To publish new content, add it to `school/packs.json` and **raise `v` by one**:

```json
{ "v": 2,
  "subjects": [ { "id": "lit", "e": "📚", "bg": "#FFF0F6", "en": ["Literature", "Intro…"], "pl": ["Literatura", "Wstęp…"] } ],
  "exhibits": [ { "id": "press", "sub": "physics", "y": 1440, "e": "📰", "bg": "#F7EFE2",
                  "svg": "<g data-p=\"part\">…</g>",
                  "en": { "n": "Name", "w": "when · where", "who": "inventor", "i": "intro",
                          "m": [["emoji", "material", "why"]],
                          "s": [["step text", "parts that appear"]],
                          "p": { "part": ["Part name", "What it does"] },
                          "q": ["question", "correct", "wrong", "wrong", "explanation"] },
                  "pl": { … the same in Polish … } } ],
  "figs": { "music": [["mozart", 1770]] },
  "newIds": ["press"] }
```

Pictures are 300×240 SVG; every `<g data-p="…">` is a part children can zoom into. Animation classes: `a-spin a-bob a-wig a-float a-tw a-flick a-pulse a-glow a-sway a-swing a-vib a-key a-slide a-wave a-swirl a-draw`.


## Music
The songs (`m-*.mp3`) are our own orchestral arrangements of traditional and public-domain melodies, rendered with the MuseScore General SoundFont (MIT licence, S. Christian Collins and contributors).

## Rooms of the house (2027-01-01)
Seven rooms per buddy (`RM`, `roomsOf` in `index.html`): bedroom, kitchen, bathroom, toilet (people) or garden (animals), living room (animals: their own burrow, hive, hen house...), library, playroom. Care buttons walk the buddy to the right room (`actRoom`) and use the real thing there: bed, bathtub, table, armchair (`poseSvg`). Furniture is kept per room (`S.home.placed[].r`), up to 6 pieces each; `FR` says which room a piece suits, its size and whether it hangs on the wall.

## Seasonal decorations

The house is decorated by the calendar (`season()` in `index.html`): winter 1 Dec - 6 Jan, Valentine's Day 7-14 Feb, spring 20 Mar - 30 Apr, summer 21 Jun - 31 Aug, autumn 23 Sep - 30 Nov, Halloween 24-31 Oct. Nothing religious. Grown-ups can pick a theme or switch decorations off in the settings. Preview: `?season=win|val|spr|sum|aut|hal|off`. Pictures: `d_<season>0` (garland) and `1`-`3` in `art.js`.
