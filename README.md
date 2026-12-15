# Karaoke JS

Player karaoke configurabil pe mai multe trackuri de voce, în Vanilla JavaScript.
Fără framework-uri, fără build, fără sunet. Gata pentru GitHub Pages.

## Cum îl publici pe GitHub Pages

1. Pune fișierele (`index.html`, `style.css`, `app.js`) în repo.
2. În repo: **Settings → Pages**.
3. La **Build and deployment → Source** alege **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`, apoi **Save**.
5. După un minut, pagina e la `https://<utilizator>.github.io/<repo>/`.

## Cum îl configurezi

Totul e în `CONFIG`, sus în `app.js`:

- **Trackuri**: adaugi un track în `tracks` (id, nume, culoare) și apare automat o coloană nouă.
- **Versuri**: `rows` sunt rânduri interclasate — fiecare rând e un moment,
  cu câte un vers per track. `null` înseamnă pauză pentru trackul acela.
- **Durată globală**: `defaultLineSeconds` pentru toate versurile.
- **Durată pe un vers**: adaugi `seconds: 3.5` pe rândul respectiv.
- **Pregătire**: `prepSeconds` — numărătoarea inversă de la început.

Exemplu cu trei trackuri:

```js
tracks: [
  { id: "baieti", name: "BĂIEȚI", color: "#50afff" },
  { id: "fete",   name: "FETE",   color: "#ff6eaf" },
  { id: "toti",   name: "TOȚI",   color: "#ffd75e" },
],
rows: [
  { baieti: "Domn, domn să-nălțăm", fete: null, toti: null },
  { baieti: "Domn, domn să-nălțăm", fete: "Am plecat să colindăm", toti: null, seconds: 3 },
]
```

## Platforma de construit karaoke

Apasă **✏️ Editare** în pagină:

- **Trackuri**: adaugi/ștergi trackuri, le schimbi numele și culoarea; coloanele se generează automat.
- **Versuri**: editezi fiecare rând interclasat, adaugi/ștergi/muți rânduri, setezi durata pe un rând anume.
- **Configurații**: salvezi/încarci/ștergi configurații în browser (localStorage), export/import JSON.
- Exemplul inclus: „Domn, domn să-nălțăm”, 2 trackuri (băieți albastru, fete roz), timing egal 2,2 s/vers.
