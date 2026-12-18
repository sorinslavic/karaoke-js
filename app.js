// Karaoke JS - platforma de construit karaoke pe mai multe trackuri de voce.
// Vanilla JavaScript, fara framework-uri, fara build. Gata pentru GitHub Pages.
//
// Modelul de date (o configuratie):
// {
//   name: "Domn, domn să-nălțăm",
//   prepSeconds: 5,            // numaratoare inversa la inceput
//   defaultLineSeconds: 1.9,   // durata implicita a fiecarui rand/vers
//   tracks: [ { id, name, color }, ... ],   // fiecare track = o coloana
//   rows: [ { <trackId>: "vers" | null, seconds?: 3.5 }, ... ]
//   // rows sunt interclasate: fiecare rand e un moment, cate un vers per
//   // track, null = pauza. seconds suprascrie durata doar pentru randul ala.
// }

const SAMPLE = {
  name: "Domn, domn să-nălțăm",
  prepSeconds: 5,
  defaultLineSeconds: 1.9,
  tracks: [
    { id: "baieti", name: "BĂIEȚI" },
    { id: "fete", name: "FETE" },
  ],
  rows: [
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: "Am plecat să colindăm" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Când boierii nu-s acasă", fete: "Când boierii nu-s acasă" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Când boierii nu-s acasă", fete: "Când boierii nu-s acasă" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: "C-au plecat la vânătoare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Să vâneze căprioare", fete: "Să vâneze căprioare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Să vâneze căprioare", fete: "Să vâneze căprioare" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: "Căprioare n-au vânat" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Și-au vânat un iepuraș", fete: "Și-au vânat un iepuraș" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Și-au vânat un iepuraș", fete: "Și-au vânat un iepuraș" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: "Să facă din blana lui" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Veșmânt frumos Domnului", fete: "Veșmânt frumos Domnului" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Veșmânt frumos Domnului", fete: "Veșmânt frumos Domnului" },
    { baieti: "Domn, domn să-nălțăm", fete: "Domn, domn să-nălțăm" },
    { baieti: "Domn, domn să-nălțăm", fete: null },
    { baieti: "Domn, domn să-nălțăm", fete: null },
  ],
};

const SAMPLE2 = {
  "name": "O, ce veste minunată",
  "prepSeconds": 14.05,
  "audio": "OCE_AUDIO",
  "voiceAudio": "OCE_VOICE_AUDIO",
  "defaultLineSeconds": 6,
  "tracks": [
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    },
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    }
  ],
  "rows": [
    {
      "baieti": "O, ce veste minunată!",
      "fete": null,
      "seconds": 6.15
    },
    {
      "baieti": "În Betleem ni se-arată",
      "fete": null,
      "seconds": 6.9
    },
    {
      "baieti": "Astăzi s-a născut",
      "fete": "Astăzi s-a născut",
      "seconds": 3
    },
    {
      "baieti": "Cel făr' de-nceput",
      "fete": "Cel făr' de-nceput",
      "seconds": 3.15
    },
    {
      "baieti": "Cum au zis proorocii.",
      "fete": "Cum au zis proorocii.",
      "seconds": 5.9
    },
    {
      "baieti": "Astăzi s-a născut",
      "fete": "Astăzi s-a născut",
      "seconds": 3
    },
    {
      "baieti": "Cel făr' de-nceput",
      "fete": "Cel făr' de-nceput",
      "seconds": 3.15
    },
    {
      "baieti": "Cum au zis proorocii.",
      "fete": "Cum au zis proorocii.",
      "seconds": 5.9
    },
    {
      "baieti": "Că la Betleem Maria",
      "fete": "Că la Betleem Maria",
      "seconds": 6.15
    },
    {
      "baieti": "Săvârșind călătoria,",
      "fete": "Săvârșind călătoria,",
      "seconds": 6.9
    },
    {
      "baieti": "Într-un mic sălaș,",
      "fete": null,
      "seconds": 3
    },
    {
      "baieti": "Lângă-acel oraș,",
      "fete": null,
      "seconds": 3.15
    },
    {
      "baieti": "S-a născut Mesia.",
      "fete": null,
      "seconds": 6.1
    },
    {
      "baieti": "Într-un mic sălaș,",
      "fete": "Într-un mic sălaș,",
      "seconds": 3
    },
    {
      "baieti": "Lângă-acel oraș,",
      "fete": "Lângă-acel oraș,",
      "seconds": 3.15
    },
    {
      "baieti": "S-a născut Mesia.",
      "fete": "S-a născut Mesia.",
      "seconds": 6.1
    },
    {
      "baieti": "⏸ Pauză",
      "fete": "⏸ Pauză",
      "seconds": 11.65
    },
    {
      "baieti": "Pe Fiul în al Său nume,",
      "fete": "Pe Fiul în al Său nume,",
      "seconds": 6.15
    },
    {
      "baieti": "Tatăl L-a trimis în lume,",
      "fete": "Tatăl L-a trimis în lume,",
      "seconds": 6.9
    },
    {
      "baieti": null,
      "fete": "Să se nască",
      "seconds": 3
    },
    {
      "baieti": null,
      "fete": "și să crească,",
      "seconds": 3.15
    },
    {
      "baieti": null,
      "fete": "Să ne mântuiască.",
      "seconds": 6.1
    },
    {
      "baieti": "Să se nască",
      "fete": "Să se nască",
      "seconds": 3
    },
    {
      "baieti": "și să crească,",
      "fete": "și să crească,",
      "seconds": 3.15
    },
    {
      "baieti": "Să ne mântuiască.",
      "fete": "Să ne mântuiască.",
      "seconds": 6.1
    },
    {
      "baieti": "⏸ Pauză",
      "fete": "⏸ Pauză",
      "seconds": 2.7
    },
    {
      "baieti": "E Iisus Păstorul mare",
      "fete": "E Iisus Păstorul mare",
      "seconds": 6.15
    },
    {
      "baieti": "Turmă ca El nimeni n-are",
      "fete": "Turmă ca El nimeni n-are",
      "seconds": 6.9
    },
    {
      "baieti": "Noi Îl lăudăm",
      "fete": "Noi Îl lăudăm",
      "seconds": 3
    },
    {
      "baieti": "și ne închinăm",
      "fete": "și ne închinăm",
      "seconds": 3.15
    },
    {
      "baieti": "Cu credință tare.",
      "fete": "Cu credință tare.",
      "seconds": 6.1
    },
    {
      "baieti": "Noi Îl lăudăm",
      "fete": "Noi Îl lăudăm",
      "seconds": 3
    },
    {
      "baieti": null,
      "fete": "și ne închinăm",
      "seconds": 3.15
    },
    {
      "baieti": null,
      "fete": "Cu credință tare.",
      "seconds": 6.1
    },
    {
      "baieti": "⏸ Final",
      "fete": "⏸ Final",
      "seconds": 16.86
    }
  ]
};

const SAMPLE3 = {
  "name": "Iată vin colindători",
  "prepSeconds": 7.5,
  "audio": "IATA_AUDIO",
  "defaultLineSeconds": 2.94,
  "tracks": [
    {
      "id": "fundal",
      "name": "FUNDAL",
      "color": "#f5c542"
    },
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": null,
      "baieti": null,
      "seconds": 4.3
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "Iată vin colindători",
      "baieti": null,
      "seconds": 3.72
    },
    {
      "fundal": "Colinde, colinde",
      "fete": "Florile dalbe",
      "baieti": "Florile dalbe",
      "seconds": 1.9
    },
    {
      "fundal": "Colinde, colinde, colinde",
      "fete": "Noaptea pe la cântători",
      "baieti": null,
      "seconds": 3.19
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.75
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "Și ei vin mereu, mereu",
      "baieti": null,
      "seconds": 3.72
    },
    {
      "fundal": "Colinde, colinde",
      "fete": "Florile dalbe",
      "baieti": "Florile dalbe",
      "seconds": 1.9
    },
    {
      "fundal": "Colinde, colinde, colinde",
      "fete": "Și-l aduc pe Dumnezeu",
      "baieti": null,
      "seconds": 3.19
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.75
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "Dumnezeu adevărat",
      "baieti": null,
      "seconds": 3.72
    },
    {
      "fundal": "Colinde, colinde",
      "fete": "Florile dalbe",
      "baieti": "Florile dalbe",
      "seconds": 1.9
    },
    {
      "fundal": "Colinde, colinde, colinde",
      "fete": "Soare-n raze luminat",
      "baieti": null,
      "seconds": 3.19
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.75
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "Iată vin colindători",
      "baieti": null,
      "seconds": 3.72
    },
    {
      "fundal": "Colinde, colinde",
      "fete": "Florile dalbe",
      "baieti": "Florile dalbe",
      "seconds": 1.9
    },
    {
      "fundal": "Colinde, colinde, colinde",
      "fete": "Noaptea pe la cântători",
      "baieti": null,
      "seconds": 3.19
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.75
    },
    {
      "fundal": "Colinde, colinde, colinde, colinde",
      "fete": null,
      "baieti": null,
      "seconds": 3.32
    },
    {
      "fundal": "⏸ Final",
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 11.57
    }
  ]
};

const SAMPLE4 = {
  "name": "Jingle Bells",
  "prepSeconds": 7,
  "defaultLineSeconds": 2.61,
  "audio": "JINGLE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Dashing through the snow",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "In a one-horse open sleigh",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Over the fields we go",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Laughing all the way",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Bells on bobtails ring",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Making spirits bright",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "What fun it is to ride and sing",
      "baieti": "What fun it is to ride and sing",
      "seconds": 2.61
    },
    {
      "fete": "A sleighing song tonight, oh!",
      "baieti": "A sleighing song tonight, oh!",
      "seconds": 2.61
    },
    {
      "fete": "Jingle bells, jingle bells",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Jingle all the way",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": null,
      "baieti": "Oh, what fun it is to ride",
      "seconds": 2.61
    },
    {
      "fete": null,
      "baieti": "In a one-horse open sleigh, hey!",
      "seconds": 2.61
    },
    {
      "fete": "Jingle bells, jingle bells",
      "baieti": "Jingle bells, jingle bells",
      "seconds": 2.61
    },
    {
      "fete": "Jingle all the way",
      "baieti": "Jingle all the way",
      "seconds": 2.61
    },
    {
      "fete": "Oh, what fun it is to ride",
      "baieti": "Oh, what fun it is to ride",
      "seconds": 2.61
    },
    {
      "fete": "In a one-horse open sleigh",
      "baieti": "In a one-horse open sleigh",
      "seconds": 2.61
    },
    {
      "fete": "Dashing through the snow",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "In a one-horse open sleigh",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Over the fields we go",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Laughing all the way",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Bells on bobtails ring",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Making spirits bright",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "What fun it is to ride and sing",
      "baieti": "What fun it is to ride and sing",
      "seconds": 2.61
    },
    {
      "fete": "A sleighing song tonight, oh!",
      "baieti": "A sleighing song tonight, oh!",
      "seconds": 2.61
    },
    {
      "fete": "Jingle bells, jingle bells",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": "Jingle all the way",
      "baieti": null,
      "seconds": 2.61
    },
    {
      "fete": null,
      "baieti": "Oh, what fun it is to ride",
      "seconds": 2.61
    },
    {
      "fete": null,
      "baieti": "In a one-horse open sleigh, hey!",
      "seconds": 2.61
    },
    {
      "fete": "Jingle bells, jingle bells",
      "baieti": "Jingle bells, jingle bells",
      "seconds": 2.61
    },
    {
      "fete": "Jingle all the way",
      "baieti": "Jingle all the way",
      "seconds": 2.61
    },
    {
      "fete": "Oh, what fun it is to ride",
      "baieti": "Oh, what fun it is to ride",
      "seconds": 2.61
    },
    {
      "fete": "In a one-horse open sleigh",
      "baieti": "In a one-horse open sleigh",
      "seconds": 2.61
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 7.68
    }
  ]
};

const SAMPLE5 = {
  "name": "Steaua sus răsare",
  "prepSeconds": 0,
  "defaultLineSeconds": 2.92,
  "audio": "STEAUA_AUDIO",
  "voiceAudio": "STEAUA_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Steaua sus răsare",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Ca o taină mare,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Steaua strălucește,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Și lumii vestește,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Că astăzi Curata,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Prea nevinovata,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Fecioara Maria,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Naște pe Mesia.",
      "seconds": 2.85
    },
    {
      "fete": "Magi cum zăriră,",
      "baieti": "Magi cum zăriră,",
      "seconds": 2.85
    },
    {
      "fete": "Steaua și porniră,",
      "baieti": "Steaua și porniră,",
      "seconds": 2.85
    },
    {
      "fete": "Mergând după rază,",
      "baieti": "Mergând după rază,",
      "seconds": 2.85
    },
    {
      "fete": "Pe Hristos să-L vază.",
      "baieti": "Pe Hristos să-L vază.",
      "seconds": 2.85
    },
    {
      "fete": "Și dacă porniră,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Îndată-L găsiră,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "La Dânsul intrară,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Și se închinară.",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Cu daruri gătite,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Lui Hristos menite,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Lui fiecare,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Bucurie mare.",
      "seconds": 2.85
    },
    {
      "fete": "Care bucurie",
      "baieti": "Care bucurie",
      "seconds": 2.85
    },
    {
      "fete": "Și aici să fie,",
      "baieti": "Și aici să fie,",
      "seconds": 2.85
    },
    {
      "fete": "De la tinerețe",
      "baieti": "De la tinerețe",
      "seconds": 2.85
    },
    {
      "fete": "Pân' la bătrânețe!",
      "baieti": "Pân' la bătrânețe!",
      "seconds": 2.85
    },
    {
      "fete": "De la tinerețe",
      "baieti": "De la tinerețe",
      "seconds": 2.85
    },
    {
      "fete": "Pân' la bătrânețe!",
      "baieti": "Pân' la bătrânețe!",
      "seconds": 2.85
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.9
    },
    {
      "fete": null,
      "baieti": "Steaua sus răsare",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Ca o taină mare,",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Steaua strălucește,",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Și lumii vestește,",
      "seconds": 2.9
    },
    {
      "fete": "Că astăzi Curata,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Prea nevinovata,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Fecioara Maria,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Naște pe Mesia.",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Magi cum zăriră,",
      "baieti": "Magi cum zăriră,",
      "seconds": 2.9
    },
    {
      "fete": "Steaua și porniră,",
      "baieti": "Steaua și porniră,",
      "seconds": 2.9
    },
    {
      "fete": "Mergând după rază,",
      "baieti": "Mergând după rază,",
      "seconds": 2.9
    },
    {
      "fete": "Pe Hristos să-L vază.",
      "baieti": "Pe Hristos să-L vază.",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Și dacă porniră,",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Îndată-L găsiră,",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "La Dânsul intrară,",
      "seconds": 2.9
    },
    {
      "fete": null,
      "baieti": "Și se închinară.",
      "seconds": 2.9
    },
    {
      "fete": "Cu daruri gătite,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Lui Hristos menite,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Lui fiecare,",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Bucurie mare.",
      "baieti": null,
      "seconds": 2.9
    },
    {
      "fete": "Care bucurie",
      "baieti": "Care bucurie",
      "seconds": 2.9
    },
    {
      "fete": "Și aici să fie,",
      "baieti": "Și aici să fie,",
      "seconds": 2.9
    },
    {
      "fete": "De la tinerețe",
      "baieti": "De la tinerețe",
      "seconds": 2.9
    },
    {
      "fete": "Pân' la bătrânețe!",
      "baieti": "Pân' la bătrânețe!",
      "seconds": 2.9
    },
    {
      "fete": "De la tinerețe",
      "baieti": "De la tinerețe",
      "seconds": 2.9
    },
    {
      "fete": "Pân' la bătrânețe!",
      "baieti": "Pân' la bătrânețe!",
      "seconds": 2.9
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 6.24
    }
  ]
};

const SAMPLE6 = {
  "name": "Last Christmas",
  "prepSeconds": 14,
  "defaultLineSeconds": 4.49,
  "audio": "LAST_CHRISTMAS_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "⏸ Intro",
      "baieti": "⏸ Intro",
      "seconds": 3.94
    },
    {
      "fete": "Last Christmas, I gave you my heart",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "But the very next day you gave it away",
      "seconds": 4.49
    },
    {
      "fete": "This year, to save me from tears",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "Last Christmas, I gave you my heart",
      "seconds": 4.49
    },
    {
      "fete": "But the very next day you gave it away",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "This year, to save me from tears",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 8.97
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 8.97
    },
    {
      "fete": "Once bitten and twice shy",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "I keep my distance, but you still catch my eye",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "Tell me, baby, do you recognize me?",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "Well, it's been a year, it doesn't surprise me",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "I wrapped it up and sent it",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "With a note saying",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "\"I love you\", I meant it",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "Now I know what a fool I've been",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "But if you kissed me now",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "I know you'd fool me again",
      "seconds": 4.49
    },
    {
      "fete": "Last Christmas, I gave you my heart",
      "baieti": "Last Christmas, I gave you my heart",
      "seconds": 4.49
    },
    {
      "fete": "But the very next day you gave it away",
      "baieti": "But the very next day you gave it away",
      "seconds": 4.49
    },
    {
      "fete": "This year, to save me from tears",
      "baieti": "This year, to save me from tears",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": "Last Christmas, I gave you my heart",
      "baieti": "Last Christmas, I gave you my heart",
      "seconds": 4.49
    },
    {
      "fete": "But the very next day you gave it away",
      "baieti": "But the very next day you gave it away",
      "seconds": 4.49
    },
    {
      "fete": "This year, to save me from tears",
      "baieti": "This year, to save me from tears",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 4.49
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "A crowded room, friends with tired eyes",
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "I'm hiding from you and your soul of ice",
      "seconds": 4.49
    },
    {
      "fete": "My God, I thought you were someone to rely on",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "Me? I guess I was a shoulder to cry on",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": "A face on a lover with a fire in his heart",
      "baieti": "A face on a lover with a fire in his heart",
      "seconds": 4.49
    },
    {
      "fete": "A man under cover but you tore me apart",
      "baieti": "A man under cover but you tore me apart",
      "seconds": 4.49
    },
    {
      "fete": "Now I've found a real love",
      "baieti": "Now I've found a real love",
      "seconds": 4.49
    },
    {
      "fete": "You'll never fool me again",
      "baieti": "You'll never fool me again",
      "seconds": 4.49
    },
    {
      "fete": "Last Christmas, I gave you my heart",
      "baieti": "Last Christmas, I gave you my heart",
      "seconds": 4.49
    },
    {
      "fete": "But the very next day you gave it away",
      "baieti": "But the very next day you gave it away",
      "seconds": 4.49
    },
    {
      "fete": "This year, to save me from tears",
      "baieti": "This year, to save me from tears",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": "Last Christmas, I gave you my heart",
      "baieti": "Last Christmas, I gave you my heart",
      "seconds": 4.49
    },
    {
      "fete": "But the very next day you gave it away",
      "baieti": "But the very next day you gave it away",
      "seconds": 4.49
    },
    {
      "fete": "This year, to save me from tears",
      "baieti": "This year, to save me from tears",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone special",
      "baieti": "I'll give it to someone special",
      "seconds": 4.49
    },
    {
      "fete": "A face on a lover with a fire in his heart",
      "baieti": null,
      "seconds": 4.49
    },
    {
      "fete": null,
      "baieti": "A man under cover but you tore him apart",
      "seconds": 4.49
    },
    {
      "fete": "Next year",
      "baieti": "Next year",
      "seconds": 4.49
    },
    {
      "fete": "I'll give it to someone",
      "baieti": "I'll give it to someone",
      "seconds": 4.49
    },
    {
      "fete": "Special",
      "baieti": "Special",
      "seconds": 4.49
    },
    {
      "fete": "Someone",
      "baieti": "Someone",
      "seconds": 4.49
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 18.07
    }
  ]
};

const SAMPLE7 = {
  "name": "Deschide ușa, creștine",
  "prepSeconds": 6,
  "defaultLineSeconds": 6,
  "audio": "DESCHIDE_USA_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Deschide ușa, creștine",
      "baieti": null,
      "seconds": 6
    },
    {
      "fete": null,
      "baieti": "Deschide ușa, creștine",
      "seconds": 6
    },
    {
      "fete": "Că venim din nou la tine",
      "baieti": "Că venim din nou la tine",
      "seconds": 6
    },
    {
      "fete": "La mulți ani, mulți ani cu bine",
      "baieti": "La mulți ani, mulți ani cu bine",
      "seconds": 6
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 12
    },
    {
      "fete": null,
      "baieti": "Drumu-i lung și-am obosit",
      "seconds": 6
    },
    {
      "fete": "Drumu-i lung și-am obosit",
      "baieti": null,
      "seconds": 6
    },
    {
      "fete": "De departe am venit",
      "baieti": "De departe am venit",
      "seconds": 6
    },
    {
      "fete": "La mulți ani, mulți ani cu bine",
      "baieti": "La mulți ani, mulți ani cu bine",
      "seconds": 6
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 12
    },
    {
      "fete": "Noi la Viflaim am fost",
      "baieti": null,
      "seconds": 6
    },
    {
      "fete": null,
      "baieti": "Noi la Viflaim am fost",
      "seconds": 6
    },
    {
      "fete": "Unde s-a născut Hristos",
      "baieti": "Unde s-a născut Hristos",
      "seconds": 6
    },
    {
      "fete": "La mulți ani, mulți ani cu bine",
      "baieti": "La mulți ani, mulți ani cu bine",
      "seconds": 6
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 12
    },
    {
      "fete": null,
      "baieti": "Și-am văzut și pe-a Sa mamă",
      "seconds": 6
    },
    {
      "fete": "Și-am văzut și pe-a Sa mamă",
      "baieti": null,
      "seconds": 6
    },
    {
      "fete": "Pe care Maria o cheamă",
      "baieti": "Pe care Maria o cheamă",
      "seconds": 6
    },
    {
      "fete": "La mulți ani, mulți ani cu bine",
      "baieti": "La mulți ani, mulți ani cu bine",
      "seconds": 6
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 8.05
    }
  ]
};

const SAMPLE8 = {
  "name": "Leru-i ler",
  "prepSeconds": 5.8,
  "defaultLineSeconds": 6.5,
  "audio": "LERUI_LER_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Noi umblăm să colindăm",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": "Pe Hristos să-L lăudăm",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "S-om umbla din casă-n casă",
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Doar la cei care ne lasă",
      "seconds": 6.5
    },
    {
      "fete": "Că la toți le-om spune iară",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": "Ce odată se-ntâmplară",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Colo-n țara evreiască",
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Maria-apucă să nască",
      "seconds": 6.5
    },
    {
      "fete": "În sălașul vitelor",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": "Jos în ieslea boilor",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Pruncul Sfânt ce Îl născură",
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Făr' oleacă de căldură",
      "seconds": 6.5
    },
    {
      "fete": "Da-i Feciorul Cerului",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": "Și Domnul Pământului",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Astă seară toți să cânte",
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Lui Hristos și Maicii Sfinte",
      "seconds": 6.5
    },
    {
      "fete": "Care bine o voitu",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": "Și pe noi ne mântuitu",
      "baieti": null,
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Să fii, gazdă, sănătoasă",
      "seconds": 6.5
    },
    {
      "fete": "Oi da, Leru-i ler",
      "baieti": "Oi da, Leru-i ler",
      "seconds": 6.5
    },
    {
      "fete": null,
      "baieti": "Ne-om duce la altă casă",
      "seconds": 6.5
    },
    {
      "fete": "Dumnezeu să-l primească",
      "baieti": "Dumnezeu să-l primească",
      "seconds": 6.5
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 5.91
    }
  ]
};

const SAMPLE9 = {
  "name": "Împodobește, mamă, bradul",
  "prepSeconds": 15,
  "defaultLineSeconds": 7.5,
  "audio": "IMPODOBESTE_AUDIO",
  "voiceAudio": "IMPODOBESTE_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 9.3
    },
    {
      "fete": "Împodobește, mamă, bradul și nu te întrista",
      "baieti": "Împodobește, mamă, bradul și nu te întrista",
      "seconds": 7.5
    },
    {
      "fete": "Asta e seara de Crăciun, este seara ta",
      "baieti": "Asta e seara de Crăciun, este seara ta",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "baieti": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "seconds": 7.5
    },
    {
      "fete": "Colindători la noi acasă, hai să-i primim cu drag",
      "baieti": "Colindători la noi acasă, hai să-i primim cu drag",
      "seconds": 7.5
    },
    {
      "fete": "E masa încărcată de nuci, mere și colăcei",
      "baieti": null,
      "seconds": 7.5
    },
    {
      "fete": "Fii veselă, mamă, la ușă-s clopoței",
      "baieti": null,
      "seconds": 7.5
    },
    {
      "fete": "Și cerul cu stele azi cântă: „E vremea colindelor”",
      "baieti": null,
      "seconds": 7.5
    },
    {
      "fete": "Hai, tată, nu plânge, e seara tuturor",
      "baieti": null,
      "seconds": 7.5
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.3
    },
    {
      "fete": "Împodobește, mamă, bradul și nu te întrista",
      "baieti": "Împodobește, mamă, bradul și nu te întrista",
      "seconds": 7.5
    },
    {
      "fete": "Asta e seara de Crăciun, este seara ta",
      "baieti": "Asta e seara de Crăciun, este seara ta",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "baieti": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "seconds": 7.5
    },
    {
      "fete": "Colindători la noi acasă, hai să-i primim cu drag",
      "baieti": "Colindători la noi acasă, hai să-i primim cu drag",
      "seconds": 7.5
    },
    {
      "fete": null,
      "baieti": "Tu, mamă, mă iartă de toate câte ți-am greșit",
      "seconds": 7.5
    },
    {
      "fete": null,
      "baieti": "Hai, strânge-mă-n brațe și spune-mi: „Bun venit!”",
      "seconds": 7.5
    },
    {
      "fete": null,
      "baieti": "E noaptea când Domnul va sta cu noi la masă iar",
      "seconds": 7.5
    },
    {
      "fete": null,
      "baieti": "Hai, tată, nu plânge, e seara tuturor",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește, mamă, bradul și nu te întrista",
      "baieti": "Împodobește, mamă, bradul și nu te întrista",
      "seconds": 7.5
    },
    {
      "fete": "Asta e seara de Crăciun, este seara ta",
      "baieti": "Asta e seara de Crăciun, este seara ta",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "baieti": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "seconds": 7.5
    },
    {
      "fete": "Colindători la noi acasă, hai să-i primim cu drag",
      "baieti": "Colindători la noi acasă, hai să-i primim cu drag",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește, mamă, bradul și nu te întrista",
      "baieti": "Împodobește, mamă, bradul și nu te întrista",
      "seconds": 7.5
    },
    {
      "fete": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "baieti": "Împodobește bradul, tată, că ne așteaptă-n prag",
      "seconds": 7.5
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 7.35
    }
  ]
};

const SAMPLE10 = {
  "name": "Manea de Crăciun — Eu sunt Moș Crăciun",
  "prepSeconds": 3.5,
  "defaultLineSeconds": 2.83,
  "audio": "MANEA_AUDIO",
  "voiceAudio": "MANEA_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": null,
      "baieti": "Lasă, vin americanii,",
      "seconds": 2.83
    },
    {
      "fete": "Că noi stăm bine cu banii!",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": "Merry Christmas! 🎄",
      "baieti": "Merry Christmas! 🎄",
      "seconds": 1.52
    },
    {
      "fete": "Moș Crăciun s-a răsturnat,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Sania i-a derapat,",
      "seconds": 2.83
    },
    {
      "fete": "Mie sacul mi-a adus,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Anul ăsta sunt pe plus!",
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Moș Crăciun s-a răsturnat,",
      "seconds": 2.83
    },
    {
      "fete": "Sania i-a derapat,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Mie sacul mi-a adus,",
      "seconds": 2.83
    },
    {
      "fete": "Anul ăsta sunt pe plus!",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.83
    },
    {
      "fete": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "baieti": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "seconds": 2.83
    },
    {
      "fete": "Și sunt cel mai bun!",
      "baieti": "Și sunt cel mai bun!",
      "seconds": 2.83
    },
    {
      "fete": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "baieti": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "seconds": 2.83
    },
    {
      "fete": "Am sacul cu bani și dau la dușmani!",
      "baieti": "Am sacul cu bani și dau la dușmani!",
      "seconds": 2.83
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.64
    },
    {
      "fete": "Moș Crăciun, la săraci,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Și lor le-a adus un sac,",
      "seconds": 2.83
    },
    {
      "fete": "Le-a adus sacul cu pietre,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Mie mi-a adus pachete.",
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Moș Crăciun, la săraci,",
      "seconds": 2.83
    },
    {
      "fete": "Și lor le-a adus un sac,",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": null,
      "baieti": "Lor, sacul cu datorii,",
      "seconds": 2.83
    },
    {
      "fete": "Și la mine trag banii!",
      "baieti": null,
      "seconds": 2.83
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.83
    },
    {
      "fete": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "baieti": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "seconds": 2.83
    },
    {
      "fete": "Și sunt cel mai bun!",
      "baieti": "Și sunt cel mai bun!",
      "seconds": 2.83
    },
    {
      "fete": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "baieti": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "seconds": 2.83
    },
    {
      "fete": "Am sacul cu bani și dau la dușmani!",
      "baieti": "Am sacul cu bani și dau la dușmani!",
      "seconds": 2.83
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.67
    },
    {
      "fete": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "baieti": "Eu sunt Moș Crăciun, știți că sunt jupân,",
      "seconds": 2.83
    },
    {
      "fete": "Și sunt cel mai bun!",
      "baieti": "Și sunt cel mai bun!",
      "seconds": 2.83
    },
    {
      "fete": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "baieti": "Eu sunt Moș Crăciun, iar am dat un tun,",
      "seconds": 2.83
    },
    {
      "fete": "Am sacul cu bani și dau la dușmani!",
      "baieti": "Am sacul cu bani și dau la dușmani!",
      "seconds": 2.83
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 4.49
    }
  ]
};

const SAMPLE11 = {
  "name": "Sculați, gazde, nu dormiți",
  "prepSeconds": 11.5,
  "defaultLineSeconds": 5.7,
  "audio": "SCULATI_AUDIO",
  "voiceAudio": "SCULATI_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Sculați, gazde, nu dormiți,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "Sculați, gazde, nu dormiți,",
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "Și voi afară ieșiți,",
      "seconds": 5.7
    },
    {
      "fete": "Și voi afară ieșiți,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.6
    },
    {
      "fete": "Vă uitați la răsărit,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "Vă uitați la răsărit,",
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "Steaua mândră ce-a ieșit,",
      "seconds": 5.7
    },
    {
      "fete": "Steaua mândră ce-a ieșit,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.2
    },
    {
      "fete": "Lângă stea, lumină mare,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "Lângă stea, lumină mare,",
      "seconds": 5.8
    },
    {
      "fete": null,
      "baieti": "Amândouă țin o cale,",
      "seconds": 5.8
    },
    {
      "fete": "Amândouă țin o cale,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 4.6
    },
    {
      "fete": "Amândouă se-ntrebară,",
      "baieti": null,
      "seconds": 5.8
    },
    {
      "fete": null,
      "baieti": "Amândouă se-ntrebară,",
      "seconds": 4.6
    },
    {
      "fete": null,
      "baieti": "Oare ce veste-i în țară?",
      "seconds": 5.7
    },
    {
      "fete": "Oare ce veste-i în țară?",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.7
    },
    {
      "fete": "Veste bună este iară,",
      "baieti": null,
      "seconds": 5.8
    },
    {
      "fete": null,
      "baieti": "Veste bună este iară,",
      "seconds": 5.7
    },
    {
      "fete": null,
      "baieti": "A născut Sfânta Fecioară,",
      "seconds": 5.8
    },
    {
      "fete": "A născut Sfânta Fecioară,",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.7
    },
    {
      "fete": "Și-a născut pe fân uscat,",
      "baieti": null,
      "seconds": 5.8
    },
    {
      "fete": null,
      "baieti": "Și-a născut pe fân uscat,",
      "seconds": 6.7
    },
    {
      "fete": null,
      "baieti": "Pe Iisus adevărat,",
      "seconds": 6.7
    },
    {
      "fete": "Pe Iisus adevărat,",
      "baieti": null,
      "seconds": 6.7
    },
    {
      "fete": "Care ne-a răscumpărat,",
      "baieti": null,
      "seconds": 5.8
    },
    {
      "fete": null,
      "baieti": "Care ne-a răscumpărat,",
      "seconds": 6.8
    },
    {
      "fete": null,
      "baieti": "Cine este împărat?",
      "seconds": 5.8
    },
    {
      "fete": "Cine este împărat?",
      "baieti": null,
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3
    },
    {
      "fete": "Împăratul cerului,",
      "baieti": "Împăratul cerului,",
      "seconds": 5.7
    },
    {
      "fete": "Împăratul cerului,",
      "baieti": "Împăratul cerului,",
      "seconds": 5.7
    },
    {
      "fete": "Și cuvântul Tatălui,",
      "baieti": "Și cuvântul Tatălui,",
      "seconds": 5.7
    },
    {
      "fete": "Și cuvântul Tatălui,",
      "baieti": "Și cuvântul Tatălui,",
      "seconds": 5.7
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 9.8
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 7.22
    }
  ]
};

const SAMPLE12 = {
  "name": "Trei păstori",
  "prepSeconds": 15,
  "defaultLineSeconds": 3.5,
  "audio": "TREI_PASTORI_AUDIO",
  "voiceAudio": "TREI_PASTORI_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 3.7
    },
    {
      "fete": "Trei păstori se întâlniră,",
      "baieti": null,
      "seconds": 4.2
    },
    {
      "fete": null,
      "baieti": "Trei păstori se întâlniră,",
      "seconds": 3.5
    },
    {
      "fete": "Raza soarelui,",
      "baieti": "Raza soarelui,",
      "seconds": 2.45
    },
    {
      "fete": "floarea soarelui,",
      "baieti": "floarea soarelui,",
      "seconds": 2.5
    },
    {
      "fete": "Și așa se sfătuiră.",
      "baieti": "Și așa se sfătuiră.",
      "seconds": 5.15
    },
    {
      "fete": null,
      "baieti": "Haideți, fraților, să mergem,",
      "seconds": 4.1
    },
    {
      "fete": "Haideți, fraților, să mergem,",
      "baieti": null,
      "seconds": 3.5
    },
    {
      "fete": "Raza soarelui,",
      "baieti": "Raza soarelui,",
      "seconds": 2.5
    },
    {
      "fete": "floarea soarelui,",
      "baieti": "floarea soarelui,",
      "seconds": 2.45
    },
    {
      "fete": "Floricele să culegem.",
      "baieti": "Floricele să culegem.",
      "seconds": 3.3
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 21.15
    },
    {
      "fete": "Și să facem o cunună,",
      "baieti": null,
      "seconds": 4.1
    },
    {
      "fete": null,
      "baieti": "Și să facem o cunună,",
      "seconds": 3.5
    },
    {
      "fete": "Raza soarelui,",
      "baieti": "Raza soarelui,",
      "seconds": 2.45
    },
    {
      "fete": "floarea soarelui,",
      "baieti": "floarea soarelui,",
      "seconds": 2.75
    },
    {
      "fete": "S-o-mpletim cu voie bună.",
      "baieti": "S-o-mpletim cu voie bună.",
      "seconds": 5.1
    },
    {
      "fete": null,
      "baieti": "Și s-o ducem lui Hristos,",
      "seconds": 3.7
    },
    {
      "fete": "Și s-o ducem lui Hristos,",
      "baieti": null,
      "seconds": 3.4
    },
    {
      "fete": "Raza soarelui,",
      "baieti": "Raza soarelui,",
      "seconds": 2.4
    },
    {
      "fete": "floarea soarelui,",
      "baieti": "floarea soarelui,",
      "seconds": 2.6
    },
    {
      "fete": "Să ne fie de folos.",
      "baieti": "Să ne fie de folos.",
      "seconds": 5.3
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 4.98
    }
  ]
};

const SAMPLE13 = {
  "name": "Moș Crăciun cu plete dalbe",
  "prepSeconds": 8.93,
  "defaultLineSeconds": 4.5,
  "audio": "MOS_CRACIUN_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Moș Crăciun cu plete dalbe",
      "baieti": null,
      "seconds": 4.5
    },
    {
      "fete": null,
      "baieti": "A sosit de prin nămeți,",
      "seconds": 4.5
    },
    {
      "fete": "Și aduce daruri multe",
      "baieti": null,
      "seconds": 4.5
    },
    {
      "fete": null,
      "baieti": "La fetițe și băieți.",
      "seconds": 4.5
    },
    {
      "fete": "Moș Crăciun,",
      "baieti": "Moș Crăciun,",
      "seconds": 2.25
    },
    {
      "fete": "Moș Crăciun!",
      "baieti": "Moș Crăciun!",
      "seconds": 2.25
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 4.42
    },
    {
      "fete": null,
      "baieti": "Din bătrâni se povestește",
      "seconds": 4.5
    },
    {
      "fete": "Că-n toți anii negreșit",
      "baieti": null,
      "seconds": 4.5
    },
    {
      "fete": null,
      "baieti": "Moș Crăciun, pribeag, sosește,",
      "seconds": 4.48
    },
    {
      "fete": "Niciodată n-a lipsit.",
      "baieti": null,
      "seconds": 4.47
    },
    {
      "fete": "Moș Crăciun,",
      "baieti": "Moș Crăciun,",
      "seconds": 2.25
    },
    {
      "fete": "Moș Crăciun!",
      "baieti": "Moș Crăciun!",
      "seconds": 2.25
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 4.5
    },
    {
      "fete": "Moș Crăciun cu plete dalbe,",
      "baieti": null,
      "seconds": 4.48
    },
    {
      "fete": null,
      "baieti": "Încotro vrei s-o apuci?",
      "seconds": 4.5
    },
    {
      "fete": "Ți-aș cânta florile dalbe,",
      "baieti": null,
      "seconds": 4.47
    },
    {
      "fete": null,
      "baieti": "De la noi să nu te duci!",
      "seconds": 4.5
    },
    {
      "fete": "Moș Crăciun,",
      "baieti": "Moș Crăciun,",
      "seconds": 2.24
    },
    {
      "fete": "Moș Crăciun!",
      "baieti": "Moș Crăciun!",
      "seconds": 2.24
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 6.74
    }
  ]
};

const SAMPLE14 = {
  "name": "Feliz Navidad",
  "prepSeconds": 12.4,
  "defaultLineSeconds": 3.2,
  "audio": "FELIZ_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.4
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.6
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.4
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.6
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.6
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.6
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.4
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.6
    },
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.4
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.6
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.4
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.4
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.4
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.4
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.4
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.6
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.6
    },
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.4
    },
    {
      "fete": null,
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": null,
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 2.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.6
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.4
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.2
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 3.4
    },
    {
      "fete": "I wanna wish you a Merry Christmas",
      "baieti": "I wanna wish you a Merry Christmas",
      "seconds": 2.4
    },
    {
      "fete": "From the bottom of my heart",
      "baieti": "From the bottom of my heart",
      "seconds": 2.4
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 1.6
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 3.2
    },
    {
      "fete": "Feliz Navidad",
      "baieti": "Feliz Navidad",
      "seconds": 1.8
    },
    {
      "fete": "Próspero año y felicidad",
      "baieti": "Próspero año y felicidad",
      "seconds": 2.2
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 3.72
    }
  ]
};

const SAMPLE15 = {
  "name": "Un 2 și 3 de 0",
  "prepSeconds": 10,
  "defaultLineSeconds": 1.41,
  "audio": "BUG_MAFIA_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 8.368
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 8.368
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 8.468
    },
    {
      "fete": null,
      "baieti": "Caddy mă numesc,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "din sud-est, București",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Vin s-atac primul loc în top,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "să-mi iau banu'",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "E anu' 2000,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "târfele să dea din fese",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Băieții care știu",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "șampanie să verse",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Cineva mă-ntreba",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "dacă-mi place viața mea",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "I-am răspuns că vine-a doua,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "după mama",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Fraierii se-agită",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "prea mult timp",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Direct din cartier",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "m-am întors cu un hit",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Umblu-ncet și sigur",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "ca un Cadillac",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "O rățușcă stă pe lac,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "o împusc în cap",
      "seconds": 1.554
    },
    {
      "fete": "„Vino la mine, că vin la tine,",
      "baieti": "„Vino la mine, că vin la tine,",
      "seconds": 1.255
    },
    {
      "fete": "că e căldură mare",
      "baieti": "că e căldură mare",
      "seconds": 1.554
    },
    {
      "fete": "Vino la soare, vino la mare,",
      "baieti": "Vino la soare, vino la mare,",
      "seconds": 1.255
    },
    {
      "fete": "să ți-o trag între picioare”",
      "baieti": "să ți-o trag între picioare”",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Înțelegi? Astea le aud",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "zi de zi",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Dar Caddy este aici",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "să te scape, dacă știi",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "E 2000, îți reamintesc,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "dau pentru mileniul trei",
      "seconds": 1.554
    },
    {
      "fete": "Vino mai în față",
      "baieti": "Vino mai în față",
      "seconds": 1.255
    },
    {
      "fete": "să producem niște lei",
      "baieti": "să producem niște lei",
      "seconds": 1.554
    },
    {
      "fete": "Nu e nimic pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "lumea asta la fel",
      "seconds": 1.405
    },
    {
      "fete": "Ca viața pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "care-o am în cartier",
      "seconds": 1.405
    },
    {
      "fete": "Străzile mi-arată",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "tot ce trebuie să știu",
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Nu e nimic pe",
      "seconds": 1.405
    },
    {
      "fete": "lumea asta la fel",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Ca viața pe",
      "seconds": 1.405
    },
    {
      "fete": "care-o am în cartier",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Străzile mi-arată",
      "seconds": 1.405
    },
    {
      "fete": "tot ce trebuie să știu",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 0.398
    },
    {
      "fete": "Stai așa, pun",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "microfonu-n felul meu",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Dă, frate, tobele cumva",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "ca să zic și eu mai greu",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Același tempo, alt ritm",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "să-ți facă varză boxele",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Întotdeauna pentru",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "totdeauna este numele",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Runda a șaptea, știi și tu,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "mâncătorii se țin de coaie",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Veteranii înțeleg mai bine",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "versul lui Tataee",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Băieții de miezul nopții",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "arestează microfonul",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Și târfele pe tocuri",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "dau întotdeauna tonul",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Știi că nimic nu e la fel",
      "baieti": "Știi că nimic nu e la fel",
      "seconds": 1.255
    },
    {
      "fete": "ca un joint prea plin",
      "baieti": "ca un joint prea plin",
      "seconds": 1.554
    },
    {
      "fete": "Doar B.U.G. Mafia în fața ta",
      "baieti": "Doar B.U.G. Mafia în fața ta",
      "seconds": 2.809
    },
    {
      "fete": "Țin să precizez",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "ce contează pentru mine",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Familia, tovarășii, fanii,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "banii și cu anii",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Vreau tot sau nimic,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "la fel ca fenta lui Dobrin",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Acum întrec adversarul",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "cu V8-ul și îi spun",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Fă niște poze cu Mafia,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "poate așa",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "O să te fută femeia ta",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "cum face campioana mea",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Nu uita, când eu zic un-doi,",
      "baieti": "Nu uita, când eu zic un-doi,",
      "seconds": 1.255
    },
    {
      "fete": "băieții sar",
      "baieti": "băieții sar",
      "seconds": 1.554
    },
    {
      "fete": "Și tu te-ntrebi de ce ai doar hârtii",
      "baieti": "Și tu te-ntrebi de ce ai doar hârtii",
      "seconds": 1.255
    },
    {
      "fete": "cu trei de zero-n buzunar",
      "baieti": "cu trei de zero-n buzunar",
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Nu e nimic pe",
      "seconds": 1.405
    },
    {
      "fete": "lumea asta la fel",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Ca viața pe",
      "seconds": 1.405
    },
    {
      "fete": "care-o am în cartier",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Străzile mi-arată",
      "seconds": 1.405
    },
    {
      "fete": "tot ce trebuie să știu",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": "Nu e nimic pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "lumea asta la fel",
      "seconds": 1.405
    },
    {
      "fete": "Ca viața pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "care-o am în cartier",
      "seconds": 1.405
    },
    {
      "fete": "Străzile mi-arată",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "tot ce trebuie să știu",
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.828
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 5.828
    },
    {
      "fete": null,
      "baieti": "Fac versuri, nu doar rime,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "să-ți intre-n cap bine",
      "seconds": 1.554
    },
    {
      "fete": "Întâmplările noastre",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "în cuvinte pentru tine",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "E anu' 2000,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "cartieru' meu e tot aici",
      "seconds": 1.554
    },
    {
      "fete": "Poți să intri,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "dar ai grijă ce zici",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Foarte important de știut:",
      "seconds": 2.809
    },
    {
      "fete": "Nimeni nu te-ascultă",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "dacă n-ai nimic de spus",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": "Mai important e că:",
      "baieti": "Mai important e că:",
      "seconds": 2.809
    },
    {
      "fete": "În 2000 s-a întors Mafia",
      "baieti": "În 2000 s-a întors Mafia",
      "seconds": 2.809
    },
    {
      "fete": null,
      "baieti": "Microfonul se îmbibă de talent,",
      "seconds": 2.809
    },
    {
      "fete": "T.H.C., TBC",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "și supradoză sentiment",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Nu trebuie să ceri,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "îți dau exact ce vrei",
      "seconds": 1.554
    },
    {
      "fete": "Eu, Tataee, Caddy,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "toți băieții mei",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Mulțumesc Dumnezeului meu,",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "care-o fi",
      "seconds": 1.554
    },
    {
      "fete": "Și mulțumesc Dumnezeului meu,",
      "baieti": null,
      "seconds": 1.255
    },
    {
      "fete": "Eazy-E",
      "baieti": null,
      "seconds": 1.554
    },
    {
      "fete": null,
      "baieti": "Am început să pun pe foaie",
      "seconds": 1.255
    },
    {
      "fete": null,
      "baieti": "tot ce simt, tot ce fac",
      "seconds": 1.554
    },
    {
      "fete": "România a-nceput",
      "baieti": "România a-nceput",
      "seconds": 1.255
    },
    {
      "fete": "să dea din cap pe hip-hop",
      "baieti": "să dea din cap pe hip-hop",
      "seconds": 1.554
    },
    {
      "fete": "Nu e nimic pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "lumea asta la fel",
      "seconds": 1.405
    },
    {
      "fete": "Ca viața pe",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "care-o am în cartier",
      "seconds": 1.405
    },
    {
      "fete": "Străzile mi-arată",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "tot ce trebuie să știu",
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Nu e nimic pe",
      "seconds": 1.405
    },
    {
      "fete": "lumea asta la fel",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Ca viața pe",
      "seconds": 1.405
    },
    {
      "fete": "care-o am în cartier",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": null,
      "baieti": "Străzile mi-arată",
      "seconds": 1.405
    },
    {
      "fete": "tot ce trebuie să știu",
      "baieti": null,
      "seconds": 1.405
    },
    {
      "fete": "Am 2000 de motive",
      "baieti": "Am 2000 de motive",
      "seconds": 1.405
    },
    {
      "fete": "ca să fiu cum vrea să fiu",
      "baieti": "ca să fiu cum vrea să fiu",
      "seconds": 1.405
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 9.962
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 9.962
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 10
    },
    {
      "fete": "⏸ Pauză",
      "baieti": "⏸ Pauză",
      "seconds": 10
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 7.081
    }
  ]
};

const SAMPLE16 = {
  "name": "Colindăm, colindăm iarna",
  "prepSeconds": 12.0,
  "defaultLineSeconds": 5.0,
  "audio": "COLINDAM_AUDIO",
  "voiceAudio": "COLINDAM_VOICE_AUDIO",
  "tracks": [
    {
      "id": "fete",
      "name": "FETE",
      "color": "#ff6eaf"
    },
    {
      "id": "baieti",
      "name": "BĂIEȚI",
      "color": "#50afff"
    }
  ],
  "rows": [
    {
      "fete": "Sculați-vă gazde mari",
      "baieti": null,
      "seconds": 4.9
    },
    {
      "fete": "În sara de Crăciun",
      "baieti": null,
      "seconds": 4.9
    },
    {
      "fete": null,
      "baieti": "Sculați voi români plugari",
      "seconds": 5.1
    },
    {
      "fete": null,
      "baieti": "În sara de Crăciun",
      "seconds": 5.1
    },
    {
      "fete": "Că vă vin colindători",
      "baieti": null,
      "seconds": 5.5
    },
    {
      "fete": "În sara de Crăciun",
      "baieti": null,
      "seconds": 5.5
    },
    {
      "fete": null,
      "baieti": "Noaptea pe la cântători",
      "seconds": 5.2
    },
    {
      "fete": null,
      "baieti": "În sara de Crăciun",
      "seconds": 5.2
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.7
    },
    {
      "fete": "Pe la uși, pe la ferești",
      "baieti": "Pe la uși, pe la ferești",
      "seconds": 3.58
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.97
    },
    {
      "fete": "Cu colinde românești",
      "baieti": "Cu colinde românești",
      "seconds": 3.85
    },
    {
      "fete": null,
      "baieti": "Drumu-i greu și-am obosit",
      "seconds": 5.3
    },
    {
      "fete": null,
      "baieti": "În sara de Crăciun",
      "seconds": 5.3
    },
    {
      "fete": "De departe am venit",
      "baieti": null,
      "seconds": 5.85
    },
    {
      "fete": "În sara de Crăciun",
      "baieti": null,
      "seconds": 4.85
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.6
    },
    {
      "fete": "Pe la uși, pe la ferești",
      "baieti": "Pe la uși, pe la ferești",
      "seconds": 3.6
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.1
    },
    {
      "fete": "Cu colinde românești",
      "baieti": "Cu colinde românești",
      "seconds": 4.1
    },
    {
      "fete": "Și colinda nu-i mai multă",
      "baieti": null,
      "seconds": 5.3
    },
    {
      "fete": "În sara de Crăciun",
      "baieti": null,
      "seconds": 5.3
    },
    {
      "fete": null,
      "baieti": "Să trăiască cine-o ascultă",
      "seconds": 5.4
    },
    {
      "fete": null,
      "baieti": "În sara de Crăciun",
      "seconds": 5.4
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.1
    },
    {
      "fete": "Pe la uși, pe la ferești",
      "baieti": "Pe la uși, pe la ferești",
      "seconds": 4.1
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 4.2
    },
    {
      "fete": "Cu colinde românești",
      "baieti": "Cu colinde românești",
      "seconds": 4.2
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 3.95
    },
    {
      "fete": "Pe la uși, pe la ferești",
      "baieti": "Pe la uși, pe la ferești",
      "seconds": 3.95
    },
    {
      "fete": "Colindăm, colindăm iarna",
      "baieti": "Colindăm, colindăm iarna",
      "seconds": 3.95
    },
    {
      "fete": "Cu colinde românești",
      "baieti": "Cu colinde românești",
      "seconds": 3.95
    },
    {
      "fete": "Colindăm, colindăm",
      "baieti": "Colindăm, colindăm",
      "seconds": 4.1
    },
    {
      "fete": "Colindăm, colindăm",
      "baieti": "Colindăm, colindăm",
      "seconds": 4.0
    },
    {
      "fete": "Colindăm, colindăm",
      "baieti": "Colindăm, colindăm",
      "seconds": 2.94
    },
    {
      "fete": "Colindăm, colindăm",
      "baieti": "Colindăm, colindăm",
      "seconds": 5.76
    },
    {
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 3.55
    }
  ]
};

const SAMPLE17 = {
  "name": "Lasă-mă, papa, la mare",
  "prepSeconds": 30.7,
  "defaultLineSeconds": 2.58,
  "audio": "ANDRE_AUDIO",
  "voiceAudio": "ANDRE_VOICE_AUDIO",
  "tracks": [
    {
      "id": "andreea-b",
      "name": "ANDREEA B.",
      "color": "#ff6eaf"
    },
    {
      "id": "andreea-a",
      "name": "ANDREEA A.",
      "color": "#a98bff"
    }
  ],
  "rows": [
    {
      "andreea-b": "Marea ascunde iubiri ce vin mereu și pleacă",
      "andreea-a": null,
      "seconds": 5.15
    },
    {
      "andreea-b": null,
      "andreea-a": "Uiți când e zi, când e noapte, nu lași timpul să treacă",
      "seconds": 5.15
    },
    {
      "andreea-b": "Am uitat de școală, stres, plictis, de toate (gata, am ajuns la mare!)",
      "andreea-a": null,
      "seconds": 5.15
    },
    {
      "andreea-b": null,
      "andreea-a": "Stăm îmbrățișați, între noi chitara tremură în șoapte",
      "seconds": 5.15
    },
    {
      "andreea-b": "Fac ce vreau, iar în jur se simte doar iubire",
      "andreea-a": null,
      "seconds": 5.15
    },
    {
      "andreea-b": null,
      "andreea-a": "Modă fără limite, promisiuni, muzică-n neștire",
      "seconds": 5.15
    },
    {
      "andreea-b": "Când mă atingi, mă pierd, simt că-nnebunesc (tata nu știe nimic!)",
      "andreea-a": null,
      "seconds": 5.15
    },
    {
      "andreea-b": null,
      "andreea-a": "Tu ești băiatul pe care îl doresc (liberă un pic)",
      "seconds": 5.15
    },
    {
      "andreea-b": "Lasă-mă, papa, la mare",
      "andreea-a": "Lasă-mă, papa, la mare",
      "seconds": 2.58
    },
    {
      "andreea-b": "Vreau distracție și soare",
      "andreea-a": "Vreau distracție și soare",
      "seconds": 2.58
    },
    {
      "andreea-b": "M-am îndrăgostit lulea",
      "andreea-a": "M-am îndrăgostit lulea",
      "seconds": 2.57
    },
    {
      "andreea-b": "Am aflat ce-i dragostea",
      "andreea-a": "Am aflat ce-i dragostea",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la mare",
      "andreea-a": "Ai-ia-ia-ia, la mare",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la soare",
      "andreea-a": "Ai-ia-ia-ia, la soare",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, cu tine",
      "andreea-a": "Ai-ia-ia-ia, cu tine",
      "seconds": 2.58
    },
    {
      "andreea-b": "E bine, ehee!",
      "andreea-a": "E bine, ehee!",
      "seconds": 2.57
    },
    {
      "andreea-b": null,
      "andreea-a": null,
      "seconds": 10.6
    },
    {
      "andreea-b": null,
      "andreea-a": "Totul e marfă, vacanța asta-i tare",
      "seconds": 5.15
    },
    {
      "andreea-b": "Mângâieri, clipe dulci și-ntâmplări pe nisipul fin la mare",
      "andreea-a": null,
      "seconds": 5.15
    },
    {
      "andreea-b": null,
      "andreea-a": "Telefonul sună, invitație la bairam",
      "seconds": 5.15
    },
    {
      "andreea-b": "Vara asta-i plină de iubire, de surprize la care nu visam",
      "andreea-a": null,
      "seconds": 4.95
    },
    {
      "andreea-b": "Lasă-mă, papa, la mare",
      "andreea-a": "Lasă-mă, papa, la mare",
      "seconds": 2.58
    },
    {
      "andreea-b": "Vreau distracție și soare",
      "andreea-a": "Vreau distracție și soare",
      "seconds": 2.58
    },
    {
      "andreea-b": "M-am îndrăgostit lulea",
      "andreea-a": "M-am îndrăgostit lulea",
      "seconds": 2.57
    },
    {
      "andreea-b": "Am aflat ce-i dragostea",
      "andreea-a": "Am aflat ce-i dragostea",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la mare",
      "andreea-a": "Ai-ia-ia-ia, la mare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la soare",
      "andreea-a": "Ai-ia-ia-ia, la soare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Ai-ia-ia-ia, cu tine",
      "andreea-a": "Ai-ia-ia-ia, cu tine",
      "seconds": 2.58
    },
    {
      "andreea-b": "E bine, ehee!",
      "andreea-a": "E bine, ehee!",
      "seconds": 2.57
    },
    {
      "andreea-b": null,
      "andreea-a": null,
      "seconds": 11.4
    },
    {
      "andreea-b": "Simt că trăiesc",
      "andreea-a": null,
      "seconds": 4.5
    },
    {
      "andreea-b": null,
      "andreea-a": "Simt că iubesc",
      "seconds": 4.8
    },
    {
      "andreea-b": "Alergăm spre nisipul fierbinte, sunt a ta iar",
      "andreea-a": null,
      "seconds": 4.7
    },
    {
      "andreea-b": null,
      "andreea-a": "Zâna mării ne invită în palatul de cleștar",
      "seconds": 4.8
    },
    {
      "andreea-b": null,
      "andreea-a": null,
      "seconds": 13.9
    },
    {
      "andreea-b": "Lasă-mă, papa, la mare",
      "andreea-a": "Lasă-mă, papa, la mare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Vreau distracție și soare",
      "andreea-a": "Vreau distracție și soare",
      "seconds": 2.58
    },
    {
      "andreea-b": "M-am îndrăgostit lulea",
      "andreea-a": "M-am îndrăgostit lulea",
      "seconds": 2.57
    },
    {
      "andreea-b": "Am aflat ce-i dragostea",
      "andreea-a": "Am aflat ce-i dragostea",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la mare",
      "andreea-a": "Ai-ia-ia-ia, la mare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la soare",
      "andreea-a": "Ai-ia-ia-ia, la soare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Ai-ia-ia-ia, cu tine",
      "andreea-a": "Ai-ia-ia-ia, cu tine",
      "seconds": 2.58
    },
    {
      "andreea-b": "E bine, ehee!",
      "andreea-a": "E bine, ehee!",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la mare",
      "andreea-a": "Ai-ia-ia-ia, la mare",
      "seconds": 2.57
    },
    {
      "andreea-b": "Ai-ia-ia-ia, la soare",
      "andreea-a": "Ai-ia-ia-ia, la soare",
      "seconds": 2.58
    },
    {
      "andreea-b": "Ai-ia-ia-ia, cu tine",
      "andreea-a": "Ai-ia-ia-ia, cu tine",
      "seconds": 2.57
    },
    {
      "andreea-b": "E bine, ehee!",
      "andreea-a": "E bine, ehee!",
      "seconds": 2.57
    },
    {
      "andreea-b": null,
      "andreea-a": null,
      "seconds": 2.16
    }
  ]
};

const SAMPLE18 = {
  "name": "Amintirile",
  "prepSeconds": 13.59,
  "defaultLineSeconds": 3.5,
  "audio": "TREI_SE_AUDIO",
  "tracks": [
    {
      "id": "grup1",
      "name": "GRUP 1",
      "color": "#50afff"
    },
    {
      "id": "grup2",
      "name": "GRUP 2",
      "color": "#ffc857"
    },
    {
      "id": "grup3",
      "name": "GRUP 3",
      "color": "#a98bff"
    }
  ],
  "rows": [
    {
      "grup1": "Amintirile mă chinuiesc",
      "grup2": "Amintirile mă chinuiesc",
      "grup3": "Amintirile mă chinuiesc",
      "seconds": 2.5
    },
    {
      "grup1": "Amintirile mă răscolesc, nu mai rezist",
      "grup2": "Amintirile mă răscolesc, nu mai rezist",
      "grup3": "Amintirile mă răscolesc, nu mai rezist",
      "seconds": 4.68
    },
    {
      "grup1": "Amintirile mă chinuiesc",
      "grup2": "Amintirile mă chinuiesc",
      "grup3": "Amintirile mă chinuiesc",
      "seconds": 2.44
    },
    {
      "grup1": "Amintirile mă răscolesc, nu mai rezist",
      "grup2": "Amintirile mă răscolesc, nu mai rezist",
      "grup3": "Amintirile mă răscolesc, nu mai rezist",
      "seconds": 4.94
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": null,
      "seconds": 20.3
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.64
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 4.64
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.64
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 6.08
    },
    {
      "grup1": "Amintirile îmi dau mereu fiori",
      "grup2": null,
      "grup3": null,
      "seconds": 2.24
    },
    {
      "grup1": null,
      "grup2": "Amintirile mă răscolesc uneori",
      "grup3": null,
      "seconds": 2.32
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": "Cât timp ai fost cu mine, am crezut că m-ai iubit",
      "seconds": 2.4
    },
    {
      "grup1": "Ai făcut ce-ai vrut din mine, m-ai amăgit",
      "grup2": null,
      "grup3": null,
      "seconds": 2.68
    },
    {
      "grup1": null,
      "grup2": "De ce oare m-ai iubit doar pentru bani?",
      "grup3": null,
      "seconds": 2.44
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": "De ce oare am pierdut atâția ani?",
      "seconds": 1.56
    },
    {
      "grup1": "Visai doar bani, trăiai pentru bani",
      "grup2": null,
      "grup3": null,
      "seconds": 2.4
    },
    {
      "grup1": null,
      "grup2": "Dorința ta, lege pentru mine, te iubeam",
      "grup3": null,
      "seconds": 2.8
    },
    {
      "grup1": "Amintirile mă chinuiesc",
      "grup2": "Amintirile mă chinuiesc",
      "grup3": "Amintirile mă chinuiesc",
      "seconds": 3.16
    },
    {
      "grup1": "Amintirile mă răscolesc, nu mai rezist",
      "grup2": "Amintirile mă răscolesc, nu mai rezist",
      "grup3": "Amintirile mă răscolesc, nu mai rezist",
      "seconds": 5.6
    },
    {
      "grup1": "Fără ea triste sunt nopțile",
      "grup2": "Fără ea triste sunt nopțile",
      "grup3": "Fără ea triste sunt nopțile",
      "seconds": 4.08
    },
    {
      "grup1": "Astăzi mi-au rămas doar amintirile",
      "grup2": "Astăzi mi-au rămas doar amintirile",
      "grup3": "Astăzi mi-au rămas doar amintirile",
      "seconds": 5.56
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.64
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 4.4
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.76
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 6.12
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": "Amintirile nu mă lasă să trăiesc",
      "seconds": 2.12
    },
    {
      "grup1": null,
      "grup2": "Amintirile nu-mi dau voie să iubesc",
      "grup3": null,
      "seconds": 2.64
    },
    {
      "grup1": "Tot ce-a fost mai scump, tot ce-ai vrut ți-am dat",
      "grup2": null,
      "grup3": null,
      "seconds": 2.24
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": "Zâmbetul tău perfid m-a înșelat",
      "seconds": 2.72
    },
    {
      "grup1": null,
      "grup2": "De ce oare m-ai iubit doar pentru bani?",
      "grup3": null,
      "seconds": 2.28
    },
    {
      "grup1": "De ce oare am pierdut atâția ani?",
      "grup2": null,
      "grup3": null,
      "seconds": 2.04
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": "Visai doar bani, trăiai pentru bani",
      "seconds": 2.04
    },
    {
      "grup1": null,
      "grup2": "Atât de mult am ținut la tine, sufeream",
      "grup3": null,
      "seconds": 3.52
    },
    {
      "grup1": "Amintirile mă chinuiesc",
      "grup2": "Amintirile mă chinuiesc",
      "grup3": "Amintirile mă chinuiesc",
      "seconds": 3.44
    },
    {
      "grup1": "Amintirile mă răscolesc, nu mai rezist",
      "grup2": "Amintirile mă răscolesc, nu mai rezist",
      "grup3": "Amintirile mă răscolesc, nu mai rezist",
      "seconds": 5.28
    },
    {
      "grup1": "Fără ea triste sunt nopțile",
      "grup2": "Fără ea triste sunt nopțile",
      "grup3": "Fără ea triste sunt nopțile",
      "seconds": 3.8
    },
    {
      "grup1": "Astăzi mi-au rămas doar amintirile",
      "grup2": "Astăzi mi-au rămas doar amintirile",
      "grup3": "Astăzi mi-au rămas doar amintirile",
      "seconds": 5.08
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.64
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 5.12
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.64
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 4.02
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": null,
      "seconds": 18.14
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.68
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 4.6
    },
    {
      "grup1": "Tu n-ai știut cât am suferit",
      "grup2": "Tu n-ai știut cât am suferit",
      "grup3": "Tu n-ai știut cât am suferit",
      "seconds": 4.56
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 4.64
    },
    {
      "grup1": "N-ai știut, tu n-ai știut",
      "grup2": "N-ai știut, tu n-ai știut",
      "grup3": "N-ai știut, tu n-ai știut",
      "seconds": 3.82
    },
    {
      "grup1": "Tu n-ai știut, tu n-ai știut",
      "grup2": "Tu n-ai știut, tu n-ai știut",
      "grup3": "Tu n-ai știut, tu n-ai știut",
      "seconds": 4.14
    },
    {
      "grup1": "Tu n-ai știut, tu n-ai știut",
      "grup2": "Tu n-ai știut, tu n-ai știut",
      "grup3": "Tu n-ai știut, tu n-ai știut",
      "seconds": 4.68
    },
    {
      "grup1": "Singur să trăiesc din amintiri",
      "grup2": "Singur să trăiesc din amintiri",
      "grup3": "Singur să trăiesc din amintiri",
      "seconds": 5.41
    },
    {
      "grup1": null,
      "grup2": null,
      "grup3": null,
      "seconds": 7.16
    }
  ]
};

const SAMPLE19 = {
  "name": "Dragostea din tei",
  "prepSeconds": 1.44,
  "defaultLineSeconds": 1.85,
  "audio": "OZONE_AUDIO",
  "tracks": [
    {
      "id": "dan",
      "name": "DAN",
      "color": "#50afff"
    },
    {
      "id": "radu",
      "name": "RADU",
      "color": "#ffc857"
    },
    {
      "id": "arsenie",
      "name": "ARSENIE",
      "color": "#a98bff"
    }
  ],
  "rows": [
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.78
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.91
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.8
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.82
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.73
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.94
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.79
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.8
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.76
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 2.02
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.78
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.85
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.84
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.94
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 2.03
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 3.85
    },
    {
      "dan": "Alo? Salut!",
      "radu": null,
      "arsenie": null,
      "seconds": 3.86
    },
    {
      "dan": "Sunt eu, un haiduc",
      "radu": null,
      "arsenie": null,
      "seconds": 3.36
    },
    {
      "dan": null,
      "radu": "Și te rog",
      "arsenie": null,
      "seconds": 1.91
    },
    {
      "dan": null,
      "radu": "Iubirea mea primește",
      "arsenie": null,
      "seconds": 3.55
    },
    {
      "dan": null,
      "radu": "Fericirea",
      "arsenie": null,
      "seconds": 2.27
    },
    {
      "dan": null,
      "radu": null,
      "arsenie": "Alo? Alo!",
      "seconds": 3.59
    },
    {
      "dan": null,
      "radu": null,
      "arsenie": "Sunt eu, Picasso",
      "seconds": 3.12
    },
    {
      "dan": "Ți-am dat beep",
      "radu": null,
      "arsenie": null,
      "seconds": 2.22
    },
    {
      "dan": "Și sunt voinic",
      "radu": null,
      "arsenie": null,
      "seconds": 1.59
    },
    {
      "dan": "Dar să știi nu-ți cer nimic",
      "radu": null,
      "arsenie": null,
      "seconds": 3.62
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 2.07
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.77
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.76
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.81
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.42
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.35
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 3.81
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 1.83
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.66
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.84
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.88
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.45
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.34
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 4.02
    },
    {
      "dan": null,
      "radu": "Te sun",
      "arsenie": null,
      "seconds": 1.89
    },
    {
      "dan": null,
      "radu": "Să-ți spun",
      "arsenie": null,
      "seconds": 1.91
    },
    {
      "dan": null,
      "radu": "Ce simt acum",
      "arsenie": null,
      "seconds": 3.68
    },
    {
      "dan": null,
      "radu": null,
      "arsenie": "Alo, iubirea mea",
      "seconds": 3.43
    },
    {
      "dan": null,
      "radu": null,
      "arsenie": "Sunt eu, fericirea",
      "seconds": 3.84
    },
    {
      "dan": "Alo? Alo!",
      "radu": null,
      "arsenie": null,
      "seconds": 3.62
    },
    {
      "dan": "Sunt iarași eu",
      "radu": null,
      "arsenie": null,
      "seconds": 1.68
    },
    {
      "dan": "Picasso",
      "radu": null,
      "arsenie": null,
      "seconds": 1.5
    },
    {
      "dan": null,
      "radu": "Ți-am dat beep",
      "arsenie": null,
      "seconds": 2.37
    },
    {
      "dan": null,
      "radu": "Și sunt voinic",
      "arsenie": null,
      "seconds": 1.39
    },
    {
      "dan": null,
      "radu": "Dar să știi nu-ți cer nimic",
      "arsenie": null,
      "seconds": 3.35
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 2.35
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.87
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.88
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.76
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.37
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.41
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 3.52
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 2.13
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.66
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.75
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.75
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.5
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.35
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 3.7
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.86
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.8
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.76
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 2.02
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.84
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.78
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.8
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.95
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 1.86
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.74
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.99
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.77
    },
    {
      "dan": "Ma-ia-hi",
      "radu": "Ma-ia-hi",
      "arsenie": "Ma-ia-hi",
      "seconds": 2.02
    },
    {
      "dan": "Ma-ia-hu",
      "radu": "Ma-ia-hu",
      "arsenie": "Ma-ia-hu",
      "seconds": 1.69
    },
    {
      "dan": "Ma-ia-ha",
      "radu": "Ma-ia-ha",
      "arsenie": "Ma-ia-ha",
      "seconds": 1.75
    },
    {
      "dan": "Ma-ia-ha-ha",
      "radu": "Ma-ia-ha-ha",
      "arsenie": "Ma-ia-ha-ha",
      "seconds": 1.9
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 2.05
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.79
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.88
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.92
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.25
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.25
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 3.72
    },
    {
      "dan": "Vrei să pleci dar",
      "radu": "Vrei să pleci dar",
      "arsenie": "Vrei să pleci dar",
      "seconds": 1.88
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.79
    },
    {
      "dan": "Nu mă, nu mă iei",
      "radu": "Nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă iei",
      "seconds": 1.88
    },
    {
      "dan": "Nu mă, nu mă, nu mă iei",
      "radu": "Nu mă, nu mă, nu mă iei",
      "arsenie": "Nu mă, nu mă, nu mă iei",
      "seconds": 1.81
    },
    {
      "dan": "Chipul tău",
      "radu": "Chipul tău",
      "arsenie": "Chipul tău",
      "seconds": 1.46
    },
    {
      "dan": "Și dragostea din tei",
      "radu": "Și dragostea din tei",
      "arsenie": "Și dragostea din tei",
      "seconds": 2.28
    },
    {
      "dan": "Mi-amintesc de ochii tăi",
      "radu": "Mi-amintesc de ochii tăi",
      "arsenie": "Mi-amintesc de ochii tăi",
      "seconds": 2.9
    },
    {
      "dan": null,
      "radu": null,
      "arsenie": null,
      "seconds": 3.46
    }
  ]
};


const SAMPLE20 = {
  "name": "Y.M.C.A.",
  "prepSeconds": 19.3,
  "defaultLineSeconds": 3.8,
  "audio": "YMCA_AUDIO",
  "tracks": [
    {
      "id": "grup1",
      "name": "GRUP 1",
      "color": "#50afff"
    },
    {
      "id": "grup2",
      "name": "GRUP 2",
      "color": "#ff6eaf"
    },
    {
      "id": "cor",
      "name": "COR",
      "color": "#ffc857"
    }
  ],
  "rows": [
    {
      "grup1": "Young man, there's no need to feel down",
      "grup2": null,
      "cor": null,
      "seconds": 3.29
    },
    {
      "grup1": null,
      "grup2": "I said, young man, pick yourself off the ground",
      "cor": null,
      "seconds": 3.63
    },
    {
      "grup1": "I said, young man, 'cause you're in a new town",
      "grup2": null,
      "cor": null,
      "seconds": 3.76
    },
    {
      "grup1": null,
      "grup2": "There's no need to be unhappy",
      "cor": null,
      "seconds": 4.13
    },
    {
      "grup1": "Young man, there's a place you can go",
      "grup2": null,
      "cor": null,
      "seconds": 3.42
    },
    {
      "grup1": null,
      "grup2": "I said, young man, when you're short on your dough",
      "cor": null,
      "seconds": 3.83
    },
    {
      "grup1": "You can stay there and I'm sure you will find",
      "grup2": null,
      "cor": null,
      "seconds": 3.8
    },
    {
      "grup1": null,
      "grup2": "Many ways to have a good time",
      "cor": null,
      "seconds": 6.55
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 3.79
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 4.8
    },
    {
      "grup1": "They have everything for young men to enjoy",
      "grup2": "They have everything for young men to enjoy",
      "cor": "They have everything for young men to enjoy",
      "seconds": 3.88
    },
    {
      "grup1": "You can hang out with all the boys",
      "grup2": "You can hang out with all the boys",
      "cor": "You can hang out with all the boys",
      "seconds": 2.63
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 3.79
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 4.84
    },
    {
      "grup1": "You can get yourself clean, you can have a good meal",
      "grup2": "You can get yourself clean, you can have a good meal",
      "cor": "You can get yourself clean, you can have a good meal",
      "seconds": 3.79
    },
    {
      "grup1": "You can do whatever you feel",
      "grup2": "You can do whatever you feel",
      "cor": "You can do whatever you feel",
      "seconds": 4.22
    },
    {
      "grup1": "Young man, are you listening to me?",
      "grup2": null,
      "cor": null,
      "seconds": 3.17
    },
    {
      "grup1": null,
      "grup2": "I said, young man, what do you wanna be?",
      "cor": null,
      "seconds": 3.54
    },
    {
      "grup1": "I said, young man, you can make real your dreams",
      "grup2": null,
      "cor": null,
      "seconds": 4.01
    },
    {
      "grup1": null,
      "grup2": "But you've got to know this one thing",
      "cor": null,
      "seconds": 4.42
    },
    {
      "grup1": "No man does it all by himself",
      "grup2": null,
      "cor": null,
      "seconds": 3.13
    },
    {
      "grup1": null,
      "grup2": "I said, young man, put your pride on the shelf",
      "cor": null,
      "seconds": 3.92
    },
    {
      "grup1": "And just go there, to the Y.M.C.A.",
      "grup2": null,
      "cor": null,
      "seconds": 3.71
    },
    {
      "grup1": null,
      "grup2": "I'm sure they can help you today",
      "cor": null,
      "seconds": 6.63
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 3.8
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 4.79
    },
    {
      "grup1": "They have everything for young men to enjoy",
      "grup2": "They have everything for young men to enjoy",
      "cor": "They have everything for young men to enjoy",
      "seconds": 3.88
    },
    {
      "grup1": "You can hang out with all the boys",
      "grup2": "You can hang out with all the boys",
      "cor": "You can hang out with all the boys",
      "seconds": 2.63
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 3.79
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 4.84
    },
    {
      "grup1": "You can get yourself clean, you can have a good meal",
      "grup2": "You can get yourself clean, you can have a good meal",
      "cor": "You can get yourself clean, you can have a good meal",
      "seconds": 3.8
    },
    {
      "grup1": "You can do whatever you feel",
      "grup2": "You can do whatever you feel",
      "cor": "You can do whatever you feel",
      "seconds": 4.29
    },
    {
      "grup1": "Young man, I was once in your shoes",
      "grup2": null,
      "cor": null,
      "seconds": 3.13
    },
    {
      "grup1": null,
      "grup2": "I said, I was down and out with the blues",
      "cor": null,
      "seconds": 3.71
    },
    {
      "grup1": "I felt no man cared if I were alive",
      "grup2": null,
      "cor": null,
      "seconds": 3.88
    },
    {
      "grup1": null,
      "grup2": "I felt the whole world was so jive",
      "cor": null,
      "seconds": 4.42
    },
    {
      "grup1": "That's when someone came up to me",
      "grup2": null,
      "cor": null,
      "seconds": 3.13
    },
    {
      "grup1": null,
      "grup2": "And said, young man, take a walk up the street",
      "cor": null,
      "seconds": 3.8
    },
    {
      "grup1": "There's a place there called the Y.M.C.A.",
      "grup2": null,
      "cor": null,
      "seconds": 3.58
    },
    {
      "grup1": null,
      "grup2": "They can start you back on your way",
      "cor": null,
      "seconds": 6.8
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 3.8
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 4.79
    },
    {
      "grup1": "They have everything for young men to enjoy",
      "grup2": "They have everything for young men to enjoy",
      "cor": "They have everything for young men to enjoy",
      "seconds": 3.88
    },
    {
      "grup1": "You can hang out with all the boys",
      "grup2": "You can hang out with all the boys",
      "cor": "You can hang out with all the boys",
      "seconds": 4.26
    },
    {
      "grup1": "Y.M.C.A.!",
      "grup2": "Y.M.C.A.!",
      "cor": "Y.M.C.A.!",
      "seconds": 2.21
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 5.25
    },
    {
      "grup1": "Young man, young man, there's no need to feel down",
      "grup2": null,
      "cor": null,
      "seconds": 3.8
    },
    {
      "grup1": null,
      "grup2": "Young man, young man, get yourself off the ground",
      "cor": null,
      "seconds": 3.46
    },
    {
      "grup1": "Y.M.C.A.!",
      "grup2": "Y.M.C.A.!",
      "cor": "Y.M.C.A.!",
      "seconds": 3.87
    },
    {
      "grup1": "It's fun to stay at the Y.M.C.A.",
      "grup2": "It's fun to stay at the Y.M.C.A.",
      "cor": "It's fun to stay at the Y.M.C.A.",
      "seconds": 12.14
    }
  ]
};

const SAMPLE21 = {
  "name": "The Roof Is on Fire",
  "prepSeconds": 8.72,
  "defaultLineSeconds": 4.9,
  "audio": "ROOF_AUDIO",
  "tracks": [
    {
      "id": "solo",
      "name": "SOLO",
      "color": "#50afff"
    },
    {
      "id": "cor",
      "name": "COR",
      "color": "#ffc857"
    }
  ],
  "rows": [
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 5
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 5.21
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 5.55
    },
    {
      "solo": "We don't need no water, let the motherfucker burn",
      "cor": "We don't need no water, let the motherfucker burn",
      "seconds": 4.75
    },
    {
      "solo": "Burn motherfucker, burn",
      "cor": "Burn motherfucker, burn",
      "seconds": 4.95
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 17.72
    },
    {
      "solo": "Hello, my name is Jimmy Pop and I'm a dumb white guy",
      "cor": null,
      "seconds": 4.62
    },
    {
      "solo": "I'm not old or new, but middle school, fifth grade, like junior high",
      "cor": null,
      "seconds": 5.01
    },
    {
      "solo": "I don't know mofo, if y'all peeps be buggin' givin' props to my hoe 'cause she fly",
      "cor": null,
      "seconds": 4.25
    },
    {
      "solo": "But I can take the heat 'cause I'm the other white meat known as \"Kid funky fried\"",
      "cor": null,
      "seconds": 4.99
    },
    {
      "solo": "Yea, I'm hung like planet Pluto, hard to see with the naked eye",
      "cor": null,
      "seconds": 4.79
    },
    {
      "solo": "But if I crashed into Uranus, I would stick it where the sun don't shine",
      "cor": null,
      "seconds": 5.83
    },
    {
      "solo": "'Cause I'm kind of like Han Solo, always stroking my own wookie",
      "cor": null,
      "seconds": 4.94
    },
    {
      "solo": "I'm the root of all that's evil, yea, but you can call me Cookie",
      "cor": null,
      "seconds": 4.84
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 4.49
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 5.59
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 4.98
    },
    {
      "solo": "We don't need no water, let the motherfucker burn",
      "cor": "We don't need no water, let the motherfucker burn",
      "seconds": 5.22
    },
    {
      "solo": "Burn motherfucker, burn",
      "cor": "Burn motherfucker, burn",
      "seconds": 4.31
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 15.48
    },
    {
      "solo": "Yo, yo",
      "cor": null,
      "seconds": 2.06
    },
    {
      "solo": "This hardcore ghetto gangster image takes a lot of practice",
      "cor": null,
      "seconds": 4.76
    },
    {
      "solo": "I'm not black like Barry White, no I am white like Frank Black is",
      "cor": null,
      "seconds": 5.01
    },
    {
      "solo": "So if man is five and the devil is six than that must make me seven",
      "cor": null,
      "seconds": 5.74
    },
    {
      "solo": "This honkey's gone to heaven",
      "cor": null,
      "seconds": 3.97
    },
    {
      "solo": "But if I go to Hell, well then I hope I burn well",
      "cor": null,
      "seconds": 4.57
    },
    {
      "solo": "I'll spend my days with J.F.K., Marvin Gaye, Martha Raye and Lawrence Welk",
      "cor": null,
      "seconds": 4.97
    },
    {
      "solo": "And Kurt Cobain, Kojak, Mark Twain and Jimi Hendrix's poltergeist",
      "cor": null,
      "seconds": 5.31
    },
    {
      "solo": "And Webster yea Emmanuel Lewis 'cause he's the Antichrist",
      "cor": null,
      "seconds": 5.38
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 4.76
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 4.82
    },
    {
      "solo": "The roof, the roof, the roof is on fire",
      "cor": "The roof, the roof, the roof is on fire",
      "seconds": 5.3
    },
    {
      "solo": "We don't need no water, let the motherfucker burn",
      "cor": "We don't need no water, let the motherfucker burn",
      "seconds": 4.2
    },
    {
      "solo": "Burn motherfucker, burn",
      "cor": "Burn motherfucker, burn",
      "seconds": 5.42
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 16.21
    },
    {
      "solo": "Everybody here we go",
      "cor": null,
      "seconds": 1.11
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.06
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.16
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.29
    },
    {
      "solo": "Throw your hands in the air",
      "cor": null,
      "seconds": 1.07
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.69
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.62
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.07
    },
    {
      "solo": "Wave 'em like you don't care",
      "cor": null,
      "seconds": 0.56
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.67
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.19
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.11
    },
    {
      "solo": "Everybody say ho",
      "cor": null,
      "seconds": 1.77
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.28
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.48
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 0.99
    },
    {
      "solo": "Everybody here we go",
      "cor": null,
      "seconds": 1.37
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.34
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.25
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.08
    },
    {
      "solo": "Throw your hands in the air",
      "cor": null,
      "seconds": 1.48
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.02
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.26
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.24
    },
    {
      "solo": "Wave 'em like you don't care",
      "cor": null,
      "seconds": 1.44
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.03
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.11
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.25
    },
    {
      "solo": "Everybody say ho",
      "cor": null,
      "seconds": 1.44
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.48
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.05
    },
    {
      "solo": "Everybody here we go",
      "cor": null,
      "seconds": 1.46
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 0.76
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.02
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.22
    },
    {
      "solo": "Throw your hands in the air",
      "cor": null,
      "seconds": 1.34
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.08
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.37
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1
    },
    {
      "solo": "Wave 'em like you don't care",
      "cor": null,
      "seconds": 1.25
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.38
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.19
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 0.82
    },
    {
      "solo": "Everybody say ho",
      "cor": null,
      "seconds": 1.65
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.09
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.3
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.13
    },
    {
      "solo": "Everybody here we go",
      "cor": null,
      "seconds": 1.43
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.76
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 0.79
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.01
    },
    {
      "solo": "Throw your hands in the air",
      "cor": null,
      "seconds": 1.18
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.47
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.85
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 0.81
    },
    {
      "solo": "Wave 'em like you don't care",
      "cor": null,
      "seconds": 0.79
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.45
    },
    {
      "solo": "C'mon party people",
      "cor": null,
      "seconds": 1.18
    },
    {
      "solo": null,
      "cor": "(Ooo, ooo)",
      "seconds": 1.44
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 4
    }
  ]
};

const SAMPLE22 = {
  "name": "Who Let the Dogs Out",
  "prepSeconds": 11.03,
  "defaultLineSeconds": 1.85,
  "audio": "DOGS_AUDIO",
  "tracks": [
    {
      "id": "solo",
      "name": "SOLO",
      "color": "#50afff"
    },
    {
      "id": "cor",
      "name": "COR 🐶",
      "color": "#ffc857"
    }
  ],
  "rows": [
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.76
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.84
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.84
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.03
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.61
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.85
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 3.84
    },
    {
      "solo": "Well the party was nice, the party was pumping (hey, yippie-yi-yo)",
      "cor": null,
      "seconds": 4.11
    },
    {
      "solo": "And everybody having a ball (hah, ho, yippie-yi-yo)",
      "cor": null,
      "seconds": 3.57
    },
    {
      "solo": "Until the fellas started name-calling (yippie-yi-yo)",
      "cor": null,
      "seconds": 3.95
    },
    {
      "solo": "And the girls respond to the call, I heard a woman shout out",
      "cor": null,
      "seconds": 3.16
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.85
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.73
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.92
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.14
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.57
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.68
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 2
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.85
    },
    {
      "solo": "Last year in the dance you had a ball",
      "cor": null,
      "seconds": 1.67
    },
    {
      "solo": "Called me mealybug and sketel",
      "cor": null,
      "seconds": 2.1
    },
    {
      "solo": "Get back gruffy, back scruffy",
      "cor": null,
      "seconds": 1.92
    },
    {
      "solo": "Get back, you flea-infested mongrel!",
      "cor": null,
      "seconds": 5.55
    },
    {
      "solo": "Gonna tell myself, \"Hey man no get angry\" (hey, yippie, yi, yo)",
      "cor": null,
      "seconds": 3.99
    },
    {
      "solo": "To any girls calling them canine, hey! (yippie, yi, yo)",
      "cor": null,
      "seconds": 3.5
    },
    {
      "solo": "But they tell me, \"Hey Man, It's part of the Party!\" (yippie yi, yo)",
      "cor": null,
      "seconds": 3.93
    },
    {
      "solo": "You put a woman in front and her man behind (yippie, yi, yo), I heard a woman shout out",
      "cor": null,
      "seconds": 3.52
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.56
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.9
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.91
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.88
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.66
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.85
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 3.21
    },
    {
      "solo": "Say, a doggy is nutting if he don't have a bone!",
      "cor": null,
      "seconds": 4.3
    },
    {
      "solo": null,
      "cor": "(Oh, doggy hold ya' bone, oh doggy hold it)",
      "seconds": 3.55
    },
    {
      "solo": "A doggy is nutting if he don't have a bone!",
      "cor": null,
      "seconds": 3.97
    },
    {
      "solo": null,
      "cor": "(Oh, doggy hold ya' bone, oh doggy hold it)",
      "seconds": 5.14
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 2.5
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.85
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.75
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.78
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.91
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.6
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.82
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 2.03
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.84
    },
    {
      "solo": "Last year in the dance you had a ball",
      "cor": null,
      "seconds": 1.69
    },
    {
      "solo": "Called me mealybug and sketel",
      "cor": null,
      "seconds": 2
    },
    {
      "solo": "Get back gruffy, back scruffy",
      "cor": null,
      "seconds": 1.75
    },
    {
      "solo": "Get back you flea-infested mongrel!",
      "cor": null,
      "seconds": 3.43
    },
    {
      "solo": "Well, if I am a dog, the party is on",
      "cor": null,
      "seconds": 2.18
    },
    {
      "solo": "I gotta get my groove cause my mind done gone",
      "cor": null,
      "seconds": 1.65
    },
    {
      "solo": "Do you see the rays coming from my eye",
      "cor": null,
      "seconds": 1.54
    },
    {
      "solo": "Walking through the place",
      "cor": null,
      "seconds": 0.64
    },
    {
      "solo": "That Diji man is breakin' it down?",
      "cor": null,
      "seconds": 1.54
    },
    {
      "solo": "Me and my white short shorts",
      "cor": null,
      "seconds": 1.04
    },
    {
      "solo": "And I can't see color, any color will do",
      "cor": null,
      "seconds": 1.66
    },
    {
      "solo": "I'll stick on you, that's why they call me Pitbull",
      "cor": null,
      "seconds": 1.96
    },
    {
      "solo": "Cause I'm the man of the land",
      "cor": null,
      "seconds": 0.11
    },
    {
      "solo": "When they see me, they say Woo!",
      "cor": null,
      "seconds": 2.95
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.97
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.79
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.82
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.12
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.59
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.82
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.87
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.07
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.66
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.71
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 2.02
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.05
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.71
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.93
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.66
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.04
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.48
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.85
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.74
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.42
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.59
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.01
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.78
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 2.03
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.54
    },
    {
      "solo": null,
      "cor": "(Woof, woof, woof, woof)",
      "seconds": 1.62
    },
    {
      "solo": "Who let the dogs out?",
      "cor": "Who let the dogs out?",
      "seconds": 1.57
    },
    {
      "solo": null,
      "cor": null,
      "seconds": 10.99
    }
  ]
};


const SAMPLE23 = {
  "name": "Dai Dai",
  "prepSeconds": 0.09,
  "defaultLineSeconds": 2,
  "audio": "DAI_DAI_AUDIO",
  "voiceAudio": "DAI_DAI_VOICE_AUDIO",
  "voiceDefault": true,
  "tracks": [
    {
      "id": "shakira",
      "name": "SHAKIRA",
      "color": "#ff6eaf"
    },
    {
      "id": "burna",
      "name": "BURNA BOY",
      "color": "#50afff"
    },
    {
      "id": "cor",
      "name": "COR",
      "color": "#ffc857"
    }
  ],
  "rows": [
    {
      "shakira": "Oh-eh, oh-eh (oh-eh)",
      "burna": null,
      "cor": "Oh-eh, oh-eh (oh-eh)",
      "seconds": 1.82
    },
    {
      "shakira": "Eh, oh-eh (oh-eh)",
      "burna": null,
      "cor": "Eh, oh-eh (oh-eh)",
      "seconds": 1.71
    },
    {
      "shakira": "Oh-eh, oh-eh (oh-eh)",
      "burna": null,
      "cor": "Oh-eh, oh-eh (oh-eh)",
      "seconds": 2.18
    },
    {
      "shakira": "Eh, oh-eh",
      "burna": null,
      "cor": "Eh, oh-eh",
      "seconds": 1.53
    },
    {
      "shakira": "You knew from the day you were born",
      "burna": null,
      "cor": null,
      "seconds": 4.42
    },
    {
      "shakira": "That here in this place you belong",
      "burna": null,
      "cor": null,
      "seconds": 4.05
    },
    {
      "shakira": "You've been this brave all along",
      "burna": null,
      "cor": null,
      "seconds": 4.03
    },
    {
      "shakira": "What broke you once made you strong",
      "burna": null,
      "cor": null,
      "seconds": 3.99
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.53
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.55
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.5
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 2.82
    },
    {
      "shakira": null,
      "burna": "Come follow your desire",
      "cor": null,
      "seconds": 2.54
    },
    {
      "shakira": null,
      "burna": "Where there's a will, there's a way",
      "cor": null,
      "seconds": 1.74
    },
    {
      "shakira": null,
      "burna": "You are the owner of that fire",
      "cor": null,
      "seconds": 2.49
    },
    {
      "shakira": null,
      "burna": "No one can take it away",
      "cor": null,
      "seconds": 1.76
    },
    {
      "shakira": null,
      "burna": "Sweat and blood to write your story",
      "cor": null,
      "seconds": 2.03
    },
    {
      "shakira": null,
      "burna": "That is how you paved the way",
      "cor": null,
      "seconds": 2.01
    },
    {
      "shakira": null,
      "burna": "You're about to reach the glory",
      "cor": null,
      "seconds": 2.16
    },
    {
      "shakira": null,
      "burna": "Only one step away",
      "cor": null,
      "seconds": 1.89
    },
    {
      "shakira": "All the highs and lows",
      "burna": "All the highs and lows",
      "cor": null,
      "seconds": 2
    },
    {
      "shakira": "All the tears and the pain",
      "burna": "All the tears and the pain",
      "cor": null,
      "seconds": 1.9
    },
    {
      "shakira": "You've been there through it all",
      "burna": "You've been there through it all",
      "cor": null,
      "seconds": 2
    },
    {
      "shakira": "Been through it all, just do it again",
      "burna": "Been through it all, just do it again",
      "cor": null,
      "seconds": 2.05
    },
    {
      "shakira": "Now you got to believe (I believe)",
      "burna": "Now you got to believe (I believe)",
      "cor": null,
      "seconds": 2.95
    },
    {
      "shakira": "'Cause you know what it takes",
      "burna": "'Cause you know what it takes",
      "cor": null,
      "seconds": 1.77
    },
    {
      "shakira": "To be living my dream",
      "burna": "To be living my dream",
      "cor": null,
      "seconds": 1.96
    },
    {
      "shakira": "At the top of your game",
      "burna": "At the top of your game",
      "cor": null,
      "seconds": 2.05
    },
    {
      "shakira": "Feel it, got everything you needed",
      "burna": "Feel it, got everything you needed",
      "cor": null,
      "seconds": 3.4
    },
    {
      "shakira": "Now bring it like you mean it",
      "burna": "Now bring it like you mean it",
      "cor": null,
      "seconds": 2.22
    },
    {
      "shakira": "Just like you mean it",
      "burna": "Just like you mean it",
      "cor": null,
      "seconds": 2.73
    },
    {
      "shakira": "Dale, no olvides lo que vales",
      "burna": null,
      "cor": null,
      "seconds": 3.5
    },
    {
      "shakira": "Juega como tú sabes",
      "burna": null,
      "cor": null,
      "seconds": 2.12
    },
    {
      "shakira": "Como tú sabes",
      "burna": null,
      "cor": null,
      "seconds": 3.19
    },
    {
      "shakira": "Energy's contagious, you know",
      "burna": null,
      "cor": null,
      "seconds": 2.14
    },
    {
      "shakira": "And it never fails, no, no",
      "burna": null,
      "cor": null,
      "seconds": 1.7
    },
    {
      "shakira": "No one's getting tired, I know",
      "burna": null,
      "cor": null,
      "seconds": 2.26
    },
    {
      "shakira": "'Cause you got that fire, ayo",
      "burna": null,
      "cor": null,
      "seconds": 1.8
    },
    {
      "shakira": "Dream a little higher",
      "burna": null,
      "cor": null,
      "seconds": 1.72
    },
    {
      "shakira": "Let's go, let's go, let's go",
      "burna": null,
      "cor": null,
      "seconds": 5.2
    },
    {
      "shakira": "Ayo",
      "burna": null,
      "cor": "Ayo",
      "seconds": 4.46
    },
    {
      "shakira": "Ayo",
      "burna": null,
      "cor": "Ayo",
      "seconds": 2.87
    },
    {
      "shakira": null,
      "burna": "We've taken all that our hearts can hold",
      "cor": null,
      "seconds": 4.53
    },
    {
      "shakira": null,
      "burna": "And we can't hold on to the past no more",
      "cor": null,
      "seconds": 3.56
    },
    {
      "shakira": null,
      "burna": "From the dirt and the tears, we make gold",
      "cor": null,
      "seconds": 4.13
    },
    {
      "shakira": null,
      "burna": "We are more than flesh and bones",
      "cor": null,
      "seconds": 2.7
    },
    {
      "shakira": "All the highs and lows (highs and lows)",
      "burna": "All the highs and lows (highs and lows)",
      "cor": null,
      "seconds": 1.94
    },
    {
      "shakira": "All the tears and the pain",
      "burna": "All the tears and the pain",
      "cor": null,
      "seconds": 1.88
    },
    {
      "shakira": "You've been there through it all",
      "burna": "You've been there through it all",
      "cor": null,
      "seconds": 1.79
    },
    {
      "shakira": "Been through it all, just do it again",
      "burna": "Been through it all, just do it again",
      "cor": null,
      "seconds": 2.41
    },
    {
      "shakira": "Now you got to believe (I believe)",
      "burna": "Now you got to believe (I believe)",
      "cor": null,
      "seconds": 2.39
    },
    {
      "shakira": "'Cause you know what it takes",
      "burna": "'Cause you know what it takes",
      "cor": null,
      "seconds": 1.86
    },
    {
      "shakira": "To be living my dream",
      "burna": "To be living my dream",
      "cor": null,
      "seconds": 1.99
    },
    {
      "shakira": "At the top of your game",
      "burna": "At the top of your game",
      "cor": null,
      "seconds": 2.04
    },
    {
      "shakira": "Feel it, got everything you needed",
      "burna": "Feel it, got everything you needed",
      "cor": null,
      "seconds": 3.49
    },
    {
      "shakira": "Now bring it like you mean it",
      "burna": "Now bring it like you mean it",
      "cor": null,
      "seconds": 2.44
    },
    {
      "shakira": "Just like you mean it",
      "burna": "Just like you mean it",
      "cor": null,
      "seconds": 2.87
    },
    {
      "shakira": "Dale, no olvides lo que vales",
      "burna": null,
      "cor": null,
      "seconds": 2.94
    },
    {
      "shakira": "Juega como tú sabes",
      "burna": null,
      "cor": null,
      "seconds": 2.43
    },
    {
      "shakira": "Como tú sabes",
      "burna": null,
      "cor": null,
      "seconds": 2.86
    },
    {
      "shakira": "Pelé, Maradona, Maldini, Romario",
      "burna": "Pelé, Maradona, Maldini, Romario",
      "cor": null,
      "seconds": 2.15
    },
    {
      "shakira": "Cristiano, Ronaldo",
      "burna": "Cristiano, Ronaldo",
      "cor": "Cristiano, Ronaldo",
      "seconds": 2.05
    },
    {
      "shakira": "El Pibe, Iniesta, Beckham y Kaká",
      "burna": "El Pibe, Iniesta, Beckham y Kaká",
      "cor": "El Pibe, Iniesta, Beckham y Kaká",
      "seconds": 2.27
    },
    {
      "shakira": "Messi, Mbappé, Salah",
      "burna": "Messi, Mbappé, Salah",
      "cor": "Messi, Mbappé, Salah",
      "seconds": 1.98
    },
    {
      "shakira": "Brazil, Uruguay, Argentina, Colombia",
      "burna": "Brazil, Uruguay, Argentina, Colombia",
      "cor": "Brazil, Uruguay, Argentina, Colombia",
      "seconds": 2.34
    },
    {
      "shakira": "US, England, Germany, France",
      "burna": "US, England, Germany, France",
      "cor": "US, England, Germany, France",
      "seconds": 1.7
    },
    {
      "shakira": "South Africa, España, Mexico, Japan",
      "burna": "South Africa, España, Mexico, Japan",
      "cor": "South Africa, España, Mexico, Japan",
      "seconds": 2.08
    },
    {
      "shakira": "Korea, Netherlands",
      "burna": "Korea, Netherlands",
      "cor": "Korea, Netherlands",
      "seconds": 2.11
    },
    {
      "shakira": "Oh-eh, oh-eh (oh-eh)",
      "burna": "Oh-eh, oh-eh (oh-eh)",
      "cor": "Oh-eh, oh-eh (oh-eh)",
      "seconds": 2.2
    },
    {
      "shakira": "Eh, oh-eh (oh-eh)",
      "burna": "Eh, oh-eh (oh-eh)",
      "cor": "Eh, oh-eh (oh-eh)",
      "seconds": 1.89
    },
    {
      "shakira": "Oh-eh, oh-eh (oh-eh)",
      "burna": "Oh-eh, oh-eh (oh-eh)",
      "cor": "Oh-eh, oh-eh (oh-eh)",
      "seconds": 1.91
    },
    {
      "shakira": "Eh, oh-eh",
      "burna": "Eh, oh-eh",
      "cor": "Eh, oh-eh",
      "seconds": 1.76
    },
    {
      "shakira": "Knew from the day you were born",
      "burna": "Knew from the day you were born",
      "cor": null,
      "seconds": 4.27
    },
    {
      "shakira": "Here in this place you belong",
      "burna": "Here in this place you belong",
      "cor": null,
      "seconds": 3.84
    },
    {
      "shakira": "You've been this brave all along",
      "burna": "You've been this brave all along",
      "cor": null,
      "seconds": 4.42
    },
    {
      "shakira": "What broke you once made you strong",
      "burna": "What broke you once made you strong",
      "cor": null,
      "seconds": 3.89
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.24
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.45
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 4.09
    },
    {
      "shakira": "Dai dai, ikou, dale, allez, let's go",
      "burna": "Dai dai, ikou, dale, allez, let's go",
      "cor": "Dai dai, ikou, dale, allez, let's go",
      "seconds": 3.72
    },
    {
      "shakira": "⏸ Final",
      "burna": "⏸ Final",
      "cor": "⏸ Final",
      "seconds": 5.08
    }
  ]
};

const SAMPLE24 = {
  "name": "Haaland (Ha Ha Ha)",
  "prepSeconds": 7.37,
  "defaultLineSeconds": 1.9,
  "audio": "HAALAND_AUDIO",
  "voiceAudio": "HAALAND_VOICE_AUDIO",
  "voiceDefault": true,
  "tracks": [
    {
      "id": "grup1",
      "name": "GRUP 1",
      "color": "#50afff"
    },
    {
      "id": "grup2",
      "name": "GRUP 2",
      "color": "#ff6eaf"
    },
    {
      "id": "cor",
      "name": "COR",
      "color": "#ffc857"
    }
  ],
  "rows": [
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.78
    },
    {
      "grup1": null,
      "grup2": "He's a blue, just like his dad",
      "cor": null,
      "seconds": 1.72
    },
    {
      "grup1": null,
      "grup2": "Now he's at the Etihad",
      "cor": null,
      "seconds": 1.72
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.94
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.98
    },
    {
      "grup1": null,
      "grup2": "Came to us from Germany",
      "cor": null,
      "seconds": 1.57
    },
    {
      "grup1": null,
      "grup2": "He's here to win the Champions League",
      "cor": null,
      "seconds": 1.9
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.86
    },
    {
      "grup1": null,
      "grup2": "Haaland, Haaland",
      "cor": null,
      "seconds": 1.91
    },
    {
      "grup1": null,
      "grup2": "Yorkshire born, Norwegian lad",
      "cor": null,
      "seconds": 1.71
    },
    {
      "grup1": null,
      "grup2": "Roy Keane tried to kill his dad",
      "cor": null,
      "seconds": 1.83
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 4.91
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 4.22
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.8
    },
    {
      "grup1": null,
      "grup2": "He's a blue, just like his dad",
      "cor": null,
      "seconds": 1.82
    },
    {
      "grup1": null,
      "grup2": "Now he's at the Etihad",
      "cor": null,
      "seconds": 1.73
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.86
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.81
    },
    {
      "grup1": "Came to us from Germany",
      "grup2": null,
      "cor": null,
      "seconds": 1.58
    },
    {
      "grup1": null,
      "grup2": "He's here to win the Champions League",
      "cor": null,
      "seconds": 2.07
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.69
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.82
    },
    {
      "grup1": null,
      "grup2": "Yorkshire born, Norwegian lad",
      "cor": null,
      "seconds": 1.93
    },
    {
      "grup1": null,
      "grup2": "Roy Keane tried to kill his dad",
      "cor": null,
      "seconds": 1.78
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey",
      "seconds": 3.73
    },
    {
      "grup1": "Hey, hey, hey, hey",
      "grup2": "Hey, hey, hey, hey",
      "cor": "Hey, hey, hey, hey",
      "seconds": 6.99
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 15.11
    },
    {
      "grup1": "Haaland, Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 6.45
    },
    {
      "grup1": "Hey, Haaland, Haaland, Haaland",
      "grup2": "Hey, Haaland, Haaland, Haaland",
      "cor": "Hey, Haaland, Haaland, Haaland",
      "seconds": 5.2
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 2.03
    },
    {
      "grup1": "Hey, hey, hey, hey, hey (hey, hey, hey, hey, hey, hey, hey)",
      "grup2": "Hey, hey, hey, hey, hey (hey, hey, hey, hey, hey, hey, hey)",
      "cor": "Hey, hey, hey, hey, hey (hey, hey, hey, hey, hey, hey, hey)",
      "seconds": 7.64
    },
    {
      "grup1": "Hey, Haaland, Haaland, Haaland",
      "grup2": "Hey, Haaland, Haaland, Haaland",
      "cor": "Hey, Haaland, Haaland, Haaland",
      "seconds": 7.07
    },
    {
      "grup1": "Hey, hey, hey, hey, hey, hey, hey, hey",
      "grup2": "Hey, hey, hey, hey, hey, hey, hey, hey",
      "cor": "Hey, hey, hey, hey, hey, hey, hey, hey",
      "seconds": 6.5
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 4.71
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.93
    },
    {
      "grup1": null,
      "grup2": "He's a blue, just like his dad",
      "cor": null,
      "seconds": 1.66
    },
    {
      "grup1": null,
      "grup2": "Now he's at the Etihad",
      "cor": null,
      "seconds": 1.83
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.85
    },
    {
      "grup1": null,
      "grup2": "Haaland, Haaland",
      "cor": null,
      "seconds": 1.79
    },
    {
      "grup1": null,
      "grup2": "Came to us from Germany",
      "cor": null,
      "seconds": 1.71
    },
    {
      "grup1": null,
      "grup2": "He's here to win the Champions League",
      "cor": null,
      "seconds": 2.02
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.8
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.76
    },
    {
      "grup1": null,
      "grup2": "Yorkshire born, Norwegian lad",
      "cor": null,
      "seconds": 1.84
    },
    {
      "grup1": null,
      "grup2": "Roy Keane tried to kill his dad",
      "cor": null,
      "seconds": 1.9
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 4.12
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 4.98
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.75
    },
    {
      "grup1": "He's a blue, just like his dad",
      "grup2": null,
      "cor": null,
      "seconds": 1.8
    },
    {
      "grup1": null,
      "grup2": "Now he's at the Etihad",
      "cor": null,
      "seconds": 1.85
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.88
    },
    {
      "grup1": "Haaland, Haaland",
      "grup2": null,
      "cor": null,
      "seconds": 1.76
    },
    {
      "grup1": null,
      "grup2": "Came to us from Germany",
      "cor": null,
      "seconds": 1.65
    },
    {
      "grup1": null,
      "grup2": "He's here to win the Champions League",
      "cor": null,
      "seconds": 1.95
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey",
      "seconds": 1.84
    },
    {
      "grup1": null,
      "grup2": "Haaland, Haaland",
      "cor": null,
      "seconds": 1.75
    },
    {
      "grup1": null,
      "grup2": "Yorkshire born, Norwegian lad",
      "cor": null,
      "seconds": 1.66
    },
    {
      "grup1": null,
      "grup2": "Roy Keane tried to kill his dad",
      "cor": null,
      "seconds": 1.86
    },
    {
      "grup1": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey, hey, hey, hey",
      "grup2": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey, hey, hey, hey",
      "cor": "Ha-Ha-Ha-Haaland, hey, hey, hey, hey, hey, hey, hey, hey",
      "seconds": 8.04
    },
    {
      "grup1": null,
      "grup2": null,
      "cor": null,
      "seconds": 7.2
    }
  ]
};


const SAMPLE25 = {
  "name": "Bohemian Rhapsody",
  "prepSeconds": 0.3,
  "defaultLineSeconds": 3.5,
  "audio": "BOHEMIAN_AUDIO",
  "voiceAudio": "BOHEMIAN_VOICE_AUDIO",
  "tracks": [
    {
      "id": "freddie",
      "name": "FREDDIE",
      "color": "#50afff"
    },
    {
      "id": "cor",
      "name": "COR",
      "color": "#ffc857"
    },
    {
      "id": "opera",
      "name": "OPERA",
      "color": "#a98bff"
    }
  ],
  "rows": [
    {
      "freddie": null,
      "cor": "Is this the real life? Is this just fantasy?",
      "opera": null,
      "seconds": 6.46
    },
    {
      "freddie": null,
      "cor": "Caught in a landslide, no escape from reality",
      "opera": null,
      "seconds": 7.24
    },
    {
      "freddie": null,
      "cor": "Open your eyes, look up to the skies and see",
      "opera": null,
      "seconds": 10.66
    },
    {
      "freddie": "I'm just a poor boy, I need no sympathy",
      "cor": "I'm just a poor boy, I need no sympathy",
      "opera": null,
      "seconds": 5.65
    },
    {
      "freddie": null,
      "cor": "Because I'm easy come, easy go, little high, little low",
      "opera": null,
      "seconds": 7.36
    },
    {
      "freddie": "Any way the wind blows doesn't really matter to me, to me",
      "cor": null,
      "opera": null,
      "seconds": 10.58
    },
    {
      "freddie": "⏸ Pauză",
      "cor": "⏸ Pauză",
      "opera": "⏸ Pauză",
      "seconds": 6.6
    },
    {
      "freddie": "Mama, just killed a man",
      "cor": null,
      "opera": null,
      "seconds": 6.2
    },
    {
      "freddie": "Put a gun against his head, pulled my trigger, now he's dead",
      "cor": null,
      "opera": null,
      "seconds": 7.06
    },
    {
      "freddie": "Mama, life had just begun",
      "cor": null,
      "opera": null,
      "seconds": 6.67
    },
    {
      "freddie": "But now I've gone and thrown it all away",
      "cor": null,
      "opera": null,
      "seconds": 6.99
    },
    {
      "freddie": "Mama, ooh, didn't mean to make you cry",
      "cor": "Mama, ooh, didn't mean to make you cry",
      "opera": null,
      "seconds": 10.03
    },
    {
      "freddie": "If I'm not back again this time tomorrow",
      "cor": null,
      "opera": null,
      "seconds": 4.84
    },
    {
      "freddie": "Carry on, carry on as if nothing really matters",
      "cor": "Carry on, carry on as if nothing really matters",
      "opera": null,
      "seconds": 8.61
    },
    {
      "freddie": "⏸ Pauză",
      "cor": "⏸ Pauză",
      "opera": "⏸ Pauză",
      "seconds": 8.67
    },
    {
      "freddie": "Too late, my time has come",
      "cor": null,
      "opera": null,
      "seconds": 6.62
    },
    {
      "freddie": "Sends shivers down my spine, body's aching all the time",
      "cor": null,
      "opera": null,
      "seconds": 6.88
    },
    {
      "freddie": "Goodbye, everybody, I've got to go",
      "cor": null,
      "opera": null,
      "seconds": 6.83
    },
    {
      "freddie": "Gotta leave you all behind and face the truth",
      "cor": null,
      "opera": null,
      "seconds": 6.86
    },
    {
      "freddie": "Mama, ooh (any way the wind blows)",
      "cor": "Mama, ooh (any way the wind blows)",
      "opera": null,
      "seconds": 6.92
    },
    {
      "freddie": "I don't wanna die",
      "cor": null,
      "opera": null,
      "seconds": 3.43
    },
    {
      "freddie": "I sometimes wish I'd never been born at all",
      "cor": null,
      "opera": null,
      "seconds": 4.45
    },
    {
      "freddie": "⏸ Solo chitară",
      "cor": "⏸ Solo chitară",
      "opera": "⏸ Solo chitară",
      "seconds": 29.57
    },
    {
      "freddie": null,
      "cor": null,
      "opera": "I see a little silhouetto of a man",
      "seconds": 2.61
    },
    {
      "freddie": null,
      "cor": "Scaramouche, Scaramouche, will you do the Fandango?",
      "opera": null,
      "seconds": 3.88
    },
    {
      "freddie": null,
      "cor": "Thunderbolt and lightning, very, very frightening me",
      "opera": "Thunderbolt and lightning, very, very frightening me",
      "seconds": 3.62
    },
    {
      "freddie": null,
      "cor": "(Galileo) Galileo, (Galileo) Galileo",
      "opera": "(Galileo) Galileo, (Galileo) Galileo",
      "seconds": 3.26
    },
    {
      "freddie": null,
      "cor": "Galileo Figaro, magnifico",
      "opera": "Galileo Figaro, magnifico",
      "seconds": 3.27
    },
    {
      "freddie": "But I'm just a poor boy, nobody loves me",
      "cor": null,
      "opera": null,
      "seconds": 3.31
    },
    {
      "freddie": null,
      "cor": "He's just a poor boy from a poor family",
      "opera": null,
      "seconds": 2.88
    },
    {
      "freddie": null,
      "cor": "Spare him his life from this monstrosity",
      "opera": null,
      "seconds": 5.13
    },
    {
      "freddie": "Easy come, easy go, will you let me go?",
      "cor": null,
      "opera": null,
      "seconds": 2.82
    },
    {
      "freddie": null,
      "cor": null,
      "opera": "Bismillah!",
      "seconds": 1.09
    },
    {
      "freddie": null,
      "cor": "No, we will not let you go (let him go)",
      "opera": null,
      "seconds": 2.71
    },
    {
      "freddie": null,
      "cor": null,
      "opera": "Bismillah!",
      "seconds": 1.2
    },
    {
      "freddie": null,
      "cor": "We will not let you go (let him go)",
      "opera": null,
      "seconds": 2
    },
    {
      "freddie": null,
      "cor": null,
      "opera": "Bismillah!",
      "seconds": 1.33
    },
    {
      "freddie": null,
      "cor": "We will not let you go (let me go)",
      "opera": null,
      "seconds": 1.72
    },
    {
      "freddie": null,
      "cor": "Will not let you go (let me go)",
      "opera": null,
      "seconds": 1.56
    },
    {
      "freddie": "Never, never, never, never let me go",
      "cor": null,
      "opera": null,
      "seconds": 3.03
    },
    {
      "freddie": null,
      "cor": "No, no, no, no, no, no, no",
      "opera": "No, no, no, no, no, no, no",
      "seconds": 2.21
    },
    {
      "freddie": null,
      "cor": null,
      "opera": "Oh, mamma mia, mamma mia",
      "seconds": 1.97
    },
    {
      "freddie": null,
      "cor": "Mamma mia, let me go",
      "opera": null,
      "seconds": 1.8
    },
    {
      "freddie": null,
      "cor": "Beelzebub has a devil put aside for me, for me, for me",
      "opera": "Beelzebub has a devil put aside for me, for me, for me",
      "seconds": 9.37
    },
    {
      "freddie": "⏸ Pauză",
      "cor": "⏸ Pauză",
      "opera": "⏸ Pauză",
      "seconds": 8.07
    },
    {
      "freddie": "So you think you can stone me and spit in my eye?",
      "cor": "So you think you can stone me and spit in my eye?",
      "opera": null,
      "seconds": 5.56
    },
    {
      "freddie": "So you think you can love me and leave me to die?",
      "cor": "So you think you can love me and leave me to die?",
      "opera": null,
      "seconds": 5.51
    },
    {
      "freddie": "Oh, baby, can't do this to me, baby",
      "cor": null,
      "opera": null,
      "seconds": 6.88
    },
    {
      "freddie": "Just gotta get out, just gotta get right outta here",
      "cor": "Just gotta get out, just gotta get right outta here",
      "opera": null,
      "seconds": 6.47
    },
    {
      "freddie": "⏸ Solo chitară",
      "cor": "⏸ Solo chitară",
      "opera": "⏸ Solo chitară",
      "seconds": 15.75
    },
    {
      "freddie": "Ooh",
      "cor": null,
      "opera": null,
      "seconds": 5.02
    },
    {
      "freddie": "Ooh, yeah, ooh, yeah",
      "cor": "Ooh, yeah, ooh, yeah",
      "opera": null,
      "seconds": 4.03
    },
    {
      "freddie": "⏸ Pauză",
      "cor": "⏸ Pauză",
      "opera": "⏸ Pauză",
      "seconds": 7.43
    },
    {
      "freddie": "Nothing really matters, anyone can see",
      "cor": null,
      "opera": null,
      "seconds": 6.75
    },
    {
      "freddie": "Nothing really matters",
      "cor": null,
      "opera": null,
      "seconds": 4.61
    },
    {
      "freddie": "Nothing really matters to me",
      "cor": null,
      "opera": null,
      "seconds": 9.35
    },
    {
      "freddie": "⏸ Pauză",
      "cor": "⏸ Pauză",
      "opera": "⏸ Pauză",
      "seconds": 10.65
    },
    {
      "freddie": null,
      "cor": "(Any way the wind blows)",
      "opera": null,
      "seconds": 7.06
    },
    {
      "freddie": "⏸ Final",
      "cor": "⏸ Final",
      "opera": "⏸ Final",
      "seconds": 10.08
    }
  ]
};

const SAMPLES = [SAMPLE, SAMPLE2, SAMPLE3, SAMPLE4, SAMPLE5, SAMPLE6, SAMPLE7, SAMPLE8, SAMPLE9, SAMPLE10, SAMPLE11, SAMPLE12, SAMPLE13, SAMPLE14, SAMPLE15, SAMPLE16, SAMPLE17, SAMPLE18, SAMPLE19, SAMPLE20, SAMPLE21, SAMPLE22, SAMPLE23, SAMPLE24, SAMPLE25];

// Catalog: tagurile sunt neexclusive. O melodie poate fi, de exemplu,
// simultan pop + colind + baladă + muzică românească.
const TAG_DEFS = [
  { id: "pop", label: "Pop" },
  { id: "rock", label: "Rock" },
  { id: "blues", label: "Blues" },
  { id: "balade", label: "Balade" },
  { id: "romaneasca", label: "Muzică românească" },
  { id: "anii-2000", label: "Anii 2000" },
  { id: "colinde", label: "Colinde" },
  { id: "hip-hop", label: "Hip hop" },
  { id: "petrecere", label: "Petrecere" },
  { id: "manele", label: "Manele" },
  { id: "international", label: "Internațional" },
  { id: "traditional", label: "Tradițional" },
  { id: "folk", label: "Folk" },
];
const CATALOG_META = [
  { artist: "Colind tradițional românesc", duration: 69.6, icon: "⭐", score: 4.0, quality: "a cappella, ritm constant", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "Colind tradițional românesc", duration: 195.06, icon: "✨", source: "https://www.youtube.com/watch?v=HN5rPAxE0nY", score: 4.6, quality: "negativ cu voce slabă, calibrat", tags: ["colinde", "romaneasca", "traditional", "balade"] },
  { artist: "Colind tradițional românesc", duration: 76.93, icon: "🔔", source: "https://www.youtube.com/watch?v=RBpuRFZXnQ0", score: 4.8, quality: "negativ curat, 3 voci", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "Colind internațional", duration: 98.20, icon: "🛷", source: "https://www.youtube.com/watch?v=I0wt0SCc47c", score: 4.9, quality: "negativ curat", tags: ["colinde", "pop", "international", "petrecere"] },
  { artist: "Colind tradițional românesc", duration: 161.64, icon: "🌟", source: "https://www.youtube.com/watch?v=GITHbkqIxhs", score: 4, quality: "voce coborâtă, ghid", tags: ["colinde", "romaneasca", "traditional", "balade"] },
  { artist: "Wham!", duration: 278.45, icon: "💔", source: "https://www.youtube.com/watch?v=JRNs1yGfbsU", score: 5.0, quality: "karaoke oficial, negativ original", tags: ["pop", "colinde", "international", "balade"] },
  { artist: "Colind tradițional românesc", duration: 146.05, icon: "🚪", source: "https://www.youtube.com/watch?v=qoPusSJuBMA", score: 4.9, quality: "negativ curat", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "Colind tradițional românesc", duration: 213.21, icon: "🌿", source: "https://www.youtube.com/watch?v=NozSVu3ae_I", score: 4.6, quality: "negativ curat", tags: ["colinde", "romaneasca", "traditional", "folk"] },
  { artist: "Fuego", duration: 198.95, icon: "🎄", source: "https://www.youtube.com/watch?v=OQ4adis20SM", score: 3.0, quality: "voce ghid audibilă", tags: ["colinde", "romaneasca", "pop", "balade"] },
  { artist: "Toni de la Brașov", duration: 173.57, icon: "🎅", source: "https://www.youtube.com/watch?v=kre7sv5XKbQ", score: 3.2, quality: "voce coborâtă, versuri reconstruite", tags: ["colinde", "romaneasca", "petrecere", "manele"] },
  { artist: "Ștefan Hrușcă", duration: 233.52, icon: "🏠", source: "https://www.youtube.com/watch?v=nGh2l2l4I9s", score: 3.9, quality: "voce coborâtă, ghid", tags: ["colinde", "romaneasca", "traditional", "folk"] },
  { artist: "Colind tradițional românesc", duration: 113.78, icon: "🐑", source: "https://www.youtube.com/watch?v=Vyaqojj8edc", score: 3.6, quality: "voce coborâtă, ghid", tags: ["colinde", "romaneasca", "traditional", "balade"] },
  { artist: "Colind românesc", duration: 91.97, icon: "🎹", source: "https://www.youtube.com/watch?v=52oinJMvJLg", score: 4.5, quality: "negativ curat, pian încet", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "José Feliciano", duration: 181.32, icon: "🌞", source: "https://www.youtube.com/watch?v=anzjkjbmOJc", score: 5.0, quality: "negativ curat", tags: ["colinde", "pop", "international", "petrecere"] },
  { artist: "B.U.G. Mafia feat. Villy", duration: 302.16, icon: "🏙️", source: "https://www.youtube.com/watch?v=jHFPjFQT-tw", score: 4.3, quality: "negativ curat, piesă lungă", tags: ["hip-hop", "romaneasca", "anii-2000"], nsfw: true },
  { artist: "Paula Seling", duration: 182.35, icon: "❄️", source: "https://www.youtube.com/watch?v=cM3-FwvH7i4", score: 3.8, quality: "voce coborâtă, ghid", tags: ["colinde", "romaneasca", "pop", "balade"] },
  { artist: "Andre", duration: 221.27, icon: "🏖️", source: "https://www.youtube.com/watch?v=lMyL7JjVIWU", score: 3.6, quality: "voce coborâtă, ghid", tags: ["anii-2000", "pop", "romaneasca", "petrecere"] },
  { artist: "3 Sud Est", duration: 243.06, icon: "💭", source: "https://www.youtube.com/watch?v=AadJC7Iv_vs", score: 4.5, quality: "negativ curat, rânduri rapide", tags: ["anii-2000", "pop", "romaneasca", "balade"] },
  { artist: "O-Zone", duration: 212.69, icon: "🌳", source: "https://www.youtube.com/watch?v=_GrHLm2ZYis", score: 5.0, quality: "instrumental curat", tags: ["anii-2000", "pop", "romaneasca", "petrecere", "international"] },
  {artist:"Village People",duration:227.71,icon:"🕺",source:"https://www.youtube.com/watch?v=wwQCD7Youiw",score:4.6,quality:"negativ curat",tags:["pop","international","petrecere"]},
  {artist:"Bloodhound Gang",duration:291.9,icon:"🔥",source:"https://www.youtube.com/watch?v=XaScSjmfW40",score:4.5,quality:"instrumental curat",tags:["rock","international","petrecere"],nsfw:true},
  {artist:"Baha Men",duration:214.11,icon:"🐶",source:"https://www.youtube.com/watch?v=lLW_NzoIsr8",score:4.6,quality:"negativ curat",tags:["pop","international","petrecere","anii-2000"]},
  {artist:"Shakira & Burna Boy",duration:223.52,icon:"⚽",source:"https://www.youtube.com/watch?v=BYGM0INmDRI",score:4.7,quality:"karaoke oficial curat",tags:["pop","international","petrecere"]},
  {artist:"CTID · suporteri Man City",duration:185.92,icon:"🏟️",source:"https://www.youtube.com/watch?v=yFfhzUCXuGo",score:4.3,quality:"karaoke curat, ghid de cor slab",tags:["pop","international","petrecere"]},
  {artist:"Queen",duration:359.47,icon:"👑",source:"https://www.youtube.com/watch?v=exnliqp8qi4",score:4.6,quality:"karaoke oficial, backing vocals ghid",tags:["rock","international","balade"]},
];
const STORAGE_KEY = "karaoke-js-configs";
let config = structuredClone(SAMPLE);

// ---------- Elemente ----------
const $ = (id) => document.getElementById(id);
const stage = $("stage"), countdownEl = $("countdown"), timerEl = $("timer");
const overlay = $("countdown-overlay"), overlayNum = $("countdown-number"), overlayDots = $("countdown-dots");
const playBtn = $("btn-play"), editor = $("editor");
const lineSlider = $("line-seconds"), prepSlider = $("prep"), lineNumber = $("line-number");

// ---------- Player ----------
let state = "idle"; // idle | playing | paused | done
let rafId = null, startedAt = 0, pausedElapsed = 0;
let columns = [];

const rowSeconds = (row) => row.seconds ?? config.defaultLineSeconds;
const totalSeconds = () =>
  Number(prepSlider.value) + config.rows.reduce((s, r) => s + rowSeconds(r), 0);
const formatTime = (s) =>
  Math.floor(s / 60) + ":" + String(Math.round(s % 60)).padStart(2, "0");

function updateLabels() {
  $("line-label").textContent = Number(config.defaultLineSeconds ?? lineSlider.value).toFixed(1);
  $("prep-label").textContent = Number(prepSlider.value).toFixed(1).replace(/\.0$/, "");
  $("total-label").textContent = formatTime(totalSeconds());
}

// Genereaza coloanele din config.tracks si injecteaza versurile fiecarui track.
function buildColumns() {
  stage.innerHTML = "";
  columns = config.tracks.map((track) => {
    const section = document.createElement("section");
    section.className = "column";
    section.style.setProperty("--track-color", track.color);
    section.setAttribute("aria-label", track.name);

    const title = document.createElement("h2");
    title.textContent = track.name;

    const viewport = document.createElement("div");
    viewport.className = "viewport";
    const trackEl = document.createElement("div");
    trackEl.className = "track";

    const rowEls = config.rows.map((row, rowIdx) => {
      const el = document.createElement("div");
      el.className = "row";
      el.title = "Click = sari la momentul ăsta";
      el.addEventListener("click", (ev) => {
        const rect = el.getBoundingClientRect();
        const frac = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
        seekTo(rowStartTime(rowIdx) + frac * rowSeconds(row));
      });
      const text = row[track.id];
      const span = document.createElement("span");
      span.textContent = text ?? "—";
      if (!text) el.classList.add("rest");
      const fill = document.createElement("div");
      fill.className = "fill";
      const dur = rowSeconds(row);
      const zones = document.createElement("div");
      zones.className = "zones";
      zones.style.backgroundSize = `${100 / dur}% 100%`;
      const durLabel = document.createElement("small");
      durLabel.className = "dur-label";
      durLabel.textContent = dur.toFixed(2) + "s";
      const idLabel = document.createElement("small");
      idLabel.className = "row-id";
      idLabel.textContent = "r" + (rowIdx + 1);
      el.append(fill, zones, idLabel, span, durLabel);
      trackEl.appendChild(el);
      return el;
    });

    viewport.appendChild(trackEl);
    section.append(title, viewport);
    stage.appendChild(section);
    return { track, viewport, trackEl, rowEls };
  });
}

function positionRows(idx, progress) {
  for (const col of columns) {
    const rowH = col.rowEls[0]?.offsetHeight || 104;
    const smooth = progress * progress * (3 - 2 * progress);
    const scroll = idx + smooth * 0.85;
    const offset = col.viewport.clientHeight / 2 - rowH / 2 - scroll * rowH;
    col.trackEl.style.transform = `translateY(${offset}px)`;
    col.rowEls.forEach((el, i) => {
      el.classList.toggle("current", i === idx);
      el.classList.toggle("sung", i < idx);
      el.querySelector(".fill").style.width =
        i === idx ? `${progress * 100}%` : "0%";
    });
  }
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60), rest = sec - m * 60;
  return m + ":" + rest.toFixed(3).padStart(6, "0");
}
function render(elapsed) {
  if (timerEl) timerEl.textContent = formatTimer(elapsed);
  const prep = Number(prepSlider.value);
  if (elapsed < prep) {
    const remain = Math.ceil(prep - elapsed);
    countdownEl.textContent = "";
    // Overlay-ul apare doar in timpul redarii, nu la incarcare/editare (render(0)).
    overlay.hidden = state !== "playing" && state !== "paused";
    overlayNum.textContent = remain;
    overlayDots.textContent = "● ".repeat(remain).trim();
    positionRows(0, 0);
    return;
  }
  countdownEl.textContent = "";
  overlay.hidden = true;
  let t = elapsed - prep, idx = config.rows.length - 1, progress = 1;
  for (let i = 0; i < config.rows.length; i++) {
    const dur = rowSeconds(config.rows[i]);
    if (t < dur) { idx = i; progress = t / dur; break; }
    t -= dur;
  }
  positionRows(idx, progress);
}

function tick(now) {
  const elapsed = (now - startedAt) / 1000;
  if (elapsed >= totalSeconds()) {
    render(totalSeconds());
    stop("done");
    countdownEl.textContent = "🎄 La mulți ani!";
    overlay.hidden = true;
    return;
  }
  render(elapsed);
  rafId = requestAnimationFrame(tick);
}
// ---------- Negativ audio (optional, din config.audio) ----------
// config.audio poate fi numele unei variabile globale cu data-URI
// (ex. "OCE_AUDIO" din audio-o-ce-veste.js) sau direct un URL/data-URI.
// Audio-ul include intro-ul de pregatire, deci porneste odata cu Play,
// de la 0, si tine pasul cu textul la pauza/restart.
let audioEl = null;
// Audio-urile se incarca lenes, doar melodia aleasa (nu toate 14 deodata).
const AUDIO_FILES = {
  OCE_AUDIO: "audio-o-ce-veste.js?v=12",
  IATA_AUDIO: "audio-iata.js?v=24",
  JINGLE_AUDIO: "audio-jingle.js?v=34",
  STEAUA_AUDIO: "audio-steaua.js?v=35",
  LAST_CHRISTMAS_AUDIO: "audio-last-christmas.js?v=37",
  DESCHIDE_USA_AUDIO: "audio-deschide-usa.js?v=37",
  LERUI_LER_AUDIO: "audio-lerui-ler.js?v=38",
  IMPODOBESTE_AUDIO: "audio-impodobeste-bradul.js?v=38",
  MANEA_AUDIO: "audio-manea-craciun.js?v=38",
  SCULATI_AUDIO: "audio-sculati-gazde.js?v=38",
  TREI_PASTORI_AUDIO: "audio-trei-pastori.js?v=38",
  MOS_CRACIUN_AUDIO: "audio-mos-craciun.js?v=38",
  FELIZ_AUDIO: "audio-feliz-navidad.js?v=38",
  BUG_MAFIA_AUDIO: "audio-bug-mafia.js?v=38",
  COLINDAM_AUDIO: "audio-colindam.js?v=40",
  ANDRE_AUDIO: "audio-andre.js?v=43",
  TREI_SE_AUDIO: "audio-3-sud-est.js?v=43",
  OZONE_AUDIO: "audio-o-zone.js?v=43",
  YMCA_AUDIO: "audio-ymca.js?v=49",
  ROOF_AUDIO: "audio-roof.js?v=49",
  DOGS_AUDIO: "audio-dogs.js?v=49",
  DAI_DAI_AUDIO: "audio-dai-dai.js?v=50",
  HAALAND_AUDIO: "audio-haaland.js?v=50",
  DAI_DAI_VOICE_AUDIO: "audio-dai-dai-voice.js?v=51",
  HAALAND_VOICE_AUDIO: "audio-haaland-voice.js?v=51",
  OCE_VOICE_AUDIO: "audio-o-ce-veste-voice.js?v=52",
  STEAUA_VOICE_AUDIO: "audio-steaua-voice.js?v=52",
  IMPODOBESTE_VOICE_AUDIO: "audio-impodobeste-voice.js?v=52",
  SCULATI_VOICE_AUDIO: "audio-sculati-voice.js?v=52",
  TREI_PASTORI_VOICE_AUDIO: "audio-trei-pastori-voice.js?v=52",
  COLINDAM_VOICE_AUDIO: "audio-colindam-voice.js?v=52",
  MANEA_VOICE_AUDIO: "audio-manea-voice.js?v=52",
  ANDRE_VOICE_AUDIO: "audio-andre-voice.js?v=52",
  BOHEMIAN_AUDIO: "audio-bohemian.js?v=53",
  BOHEMIAN_VOICE_AUDIO: "audio-bohemian-voice.js?v=53",
};
const audioLoads = {};
function loadAudioFile(key) {
  if (!key || window[key] || !AUDIO_FILES[key]) return Promise.resolve();
  if (!audioLoads[key]) {
    audioLoads[key] = new Promise((resolve) => {
      const el = document.createElement("script");
      el.src = AUDIO_FILES[key];
      el.onload = resolve;
      el.onerror = resolve;
      document.head.appendChild(el);
    });
  }
  return audioLoads[key];
}
let voiceOn = false;
function activeAudioKey() { return voiceOn && config.voiceAudio ? config.voiceAudio : config.audio; }
function audioSrc() {
  const key = activeAudioKey();
  if (!key) return null;
  if (window[key]) return window[key];
  return AUDIO_FILES[key] ? null : key;
}
function updateVoiceButton() {
  const btn = $("btn-voice");
  btn.hidden = !config.voiceAudio;
  btn.textContent = voiceOn ? "🎤 Voce: ON" : "🎤 Voce: OFF";
  btn.setAttribute("aria-pressed", String(voiceOn));
  btn.classList.toggle("voice-on", voiceOn);
}
const audioCache = {};
function ensureAudio() {
  const key = activeAudioKey();
  const src = audioSrc();
  if (!src) return null;
  if (audioEl && audioEl.dataset.srcKey !== key) audioEl.pause();
  if (!audioCache[key]) {
    audioCache[key] = new Audio(src);
    audioCache[key].dataset.srcKey = key;
    audioCache[key].preload = "auto";
  }
  audioEl = audioCache[key];
  return audioEl;
}
async function preloadBothAudios() {
  // Ambele versiuni (negativ + voce) se incarca de la deschiderea melodiei,
  // ca toggle-ul sa comute instant, fara ezitare la prima apasare.
  const keys = [config.audio, config.voiceAudio].filter(Boolean);
  await Promise.all(keys.map((k) => loadAudioFile(k)));
  for (const k of keys) {
    if (window[k] && !audioCache[k]) {
      audioCache[k] = new Audio(window[k]);
      audioCache[k].dataset.srcKey = k;
      audioCache[k].preload = "auto";
      audioCache[k].load();
    }
  }
}
function stopAudio() {
  if (!audioEl) return;
  audioEl.pause();
  try { audioEl.currentTime = 0; } catch {}
}

function rowStartTime(idx) {
  let t = Number(prepSlider.value);
  for (let i = 0; i < idx; i++) t += rowSeconds(config.rows[i]);
  return t;
}
async function seekTo(seconds) {
  const target = Math.min(totalSeconds(), Math.max(0, seconds));
  await loadAudioFile(activeAudioKey());
  const audio = ensureAudio();
  if (state === "playing") {
    startedAt = performance.now() - target * 1000;
    if (audio) { try { audio.currentTime = target; } catch {} audio.play().catch(() => {}); }
  } else {
    state = "paused";
    pausedElapsed = target;
    playBtn.textContent = "▶ Continuă";
    if (audio) { audio.pause(); try { audio.currentTime = target; } catch {} }
    render(target);
  }
}
async function play() {
  const key = activeAudioKey();
  if (key && AUDIO_FILES[key] && !window[key]) {
    playBtn.textContent = "⏳ Se încarcă melodia…";
    await loadAudioFile(key);
    if (activeAudioKey() !== key) { playBtn.textContent = "▶ Pornește"; return; }
  }
  const audio = ensureAudio();
  if (state === "paused") {
    startedAt = performance.now() - pausedElapsed * 1000;
    if (audio) {
      try { audio.currentTime = pausedElapsed; } catch {}
      audio.play().catch(() => {});
    }
  } else {
    buildColumns();
    startedAt = performance.now();
    if (audio) {
      try { audio.currentTime = 0; } catch {}
      audio.play().catch(() => {});
    }
  }
  state = "playing";
  playBtn.textContent = "⏸ Pauză";
  rafId = requestAnimationFrame(tick);
}
function pause() {
  pausedElapsed = (performance.now() - startedAt) / 1000;
  if (audioEl) audioEl.pause();
  state = "paused";
  playBtn.textContent = "▶ Continuă";
  cancelAnimationFrame(rafId);
}
function stop(next) {
  if (next === "done" && audioEl) audioEl.pause();
  state = next;
  playBtn.textContent = "▶ Pornește";
  cancelAnimationFrame(rafId);
}
function restart() {
  stopAudio();
  stop("idle");
  countdownEl.textContent = "";
  overlay.hidden = true;
  buildColumns();
  render(0);
}
// Experiență uniformă: maxim 10s de "get ready" (countdown mare), apoi
// o singură pauză "Wait & Dance" cu exact secundele rămase până la voce.
// Pauzele din mijlocul melodiei primesc același titlu, nu rămân goale.
function normalizePauses(cfg) {
  const trackIds = cfg.tracks.map((t) => t.id);
  const isPause = (row) => trackIds.every((id) => !row[id] || /pauz|wait & dance|așteaptă|intro/i.test(row[id]));
  // La colinde nu dansăm: așteptăm. La petrecere/pop rămâne Wait & Dance.
  const sampleIndex = SAMPLES.findIndex((sample) => sample.name === cfg.name);
  const tags = CATALOG_META[sampleIndex]?.tags ?? [];
  const label = tags.includes("colinde") && !tags.includes("petrecere") ? "🎄 Așteaptă…" : "💃 Wait & Dance";
  const pauseRow = (seconds) => Object.fromEntries([...trackIds.map((id) => [id, label]), ["seconds", Math.round(seconds * 100) / 100]]);
  let excess = Math.max(0, (cfg.prepSeconds ?? 0) - 10);
  cfg.prepSeconds = Math.min(10, cfg.prepSeconds ?? 0);
  while (cfg.rows.length && isPause(cfg.rows[0])) {
    excess += cfg.rows[0].seconds ?? cfg.defaultLineSeconds ?? 1.9;
    cfg.rows.shift();
  }
  if (excess > 0.05) cfg.rows.unshift(pauseRow(excess));
  cfg.rows = cfg.rows.map((row) => isPause(row) ? pauseRow(row.seconds ?? cfg.defaultLineSeconds ?? 1.9) : row);
  // Pauzele consecutive (ex. două "Pauză" la Last Christmas) devin una singură.
  cfg.rows = cfg.rows.reduce((acc, row) => {
    const prev = acc[acc.length - 1];
    if (prev && isPause(prev) && isPause(row)) prev.seconds = Math.round((prev.seconds + row.seconds) * 100) / 100;
    else acc.push(row);
    return acc;
  }, []);
  return cfg;
}
function applyConfig(cfg) {
  config = normalizePauses(structuredClone(cfg));
  lineSlider.value = Math.min(8, config.defaultLineSeconds ?? 1.9);
  lineNumber.value = config.defaultLineSeconds ?? 1.9;
  prepSlider.value = config.prepSeconds ?? 5;
  $("config-name").value = config.name ?? "";
  voiceOn = Boolean(config.voiceAudio && config.voiceDefault);
  updateVoiceButton();
  updateLabels();
  buildEditor();
  restart();
  preloadBothAudios();
}

playBtn.addEventListener("click", () => (state === "playing" ? pause() : play()));
$("btn-voice").addEventListener("click", async () => {
  if (!config.voiceAudio) return;
  const wasPlaying = state === "playing";
  const elapsed = wasPlaying ? (performance.now() - startedAt) / 1000 : (state === "paused" ? pausedElapsed : 0);
  voiceOn = !voiceOn;
  updateVoiceButton();
  await loadAudioFile(activeAudioKey());
  const audio = ensureAudio();
  if (!audio) return;
  try { audio.currentTime = elapsed; } catch {}
  if (wasPlaying) audio.play().catch(() => {});
});
$("btn-restart").addEventListener("click", restart);
$("btn-fullscreen").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
});
function setLineSeconds(value) {
  const v = Math.min(15, Math.max(0.5, Number(value) || 1.9));
  lineSlider.value = Math.min(8, v);
  lineNumber.value = v;
  config.defaultLineSeconds = v;
  updateLabels();
}
lineSlider.addEventListener("input", () => setLineSeconds(lineSlider.value));
lineNumber.addEventListener("input", () => setLineSeconds(lineNumber.value));
prepSlider.addEventListener("input", () => {
  config.prepSeconds = Number(prepSlider.value);
  updateLabels();
});
window.addEventListener("resize", () => {
  if (state === "idle") render(0);
  if (state === "done") render(totalSeconds());
});

// ---------- Editor ----------
$("btn-editor").addEventListener("click", () => { editor.hidden = false; });
$("btn-close-editor").addEventListener("click", () => { editor.hidden = true; });

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function smallBtn(label, title, onClick) {
  const b = el("button", "small-btn", label);
  b.type = "button";
  b.title = title;
  b.addEventListener("click", onClick);
  return b;
}

function buildEditor() {
  // Trackuri: nume + culoare + stergere
  const tracksBox = $("tracks-editor");
  tracksBox.innerHTML = "";
  config.tracks.forEach((track, ti) => {
    const box = el("div", "track-edit");
    const color = el("input");
    color.type = "color";
    color.value = track.color;
    color.title = "Culoarea trackului";
    color.addEventListener("input", () => {
      track.color = color.value;
      buildColumns(); render(0);
    });
    const name = el("input");
    name.type = "text";
    name.value = track.name;
    name.placeholder = "Nume track";
    name.addEventListener("input", () => {
      track.name = name.value;
      buildColumns(); render(0);
    });
    box.append(color, name);
    if (config.tracks.length > 1) {
      box.append(smallBtn("🗑", "Șterge trackul", () => {
        config.tracks.splice(ti, 1);
        config.rows.forEach((r) => delete r[track.id]);
        buildEditor(); restart();
      }));
    }
    tracksBox.appendChild(box);
  });

  // Randuri: cate un camp per track + durata proprie (optional)
  const rowsBox = $("rows-editor");
  rowsBox.innerHTML = "";
  config.rows.forEach((row, ri) => {
    const box = el("div", "row-edit");
    box.append(el("span", "num", String(ri + 1)));
    for (const track of config.tracks) {
      const input = el("input");
      input.type = "text";
      input.value = row[track.id] ?? "";
      input.placeholder = track.name;
      input.style.borderColor = track.color;
      input.addEventListener("input", () => {
        row[track.id] = input.value.trim() === "" ? null : input.value;
        buildColumns(); render(0);
      });
      box.append(input);
    }
    const secs = el("input");
    secs.type = "number";
    secs.min = "0.3"; secs.step = "0.1";
    secs.placeholder = "s";
    secs.title = "Durata acestui rând (gol = implicită)";
    if (row.seconds != null) secs.value = row.seconds;
    secs.addEventListener("input", () => {
      if (secs.value === "") delete row.seconds;
      else row.seconds = Number(secs.value);
      updateLabels();
    });
    box.append(secs);
    box.append(smallBtn("↑", "Mută sus", () => {
      if (ri === 0) return;
      [config.rows[ri - 1], config.rows[ri]] = [config.rows[ri], config.rows[ri - 1]];
      buildEditor(); restart();
    }));
    box.append(smallBtn("↓", "Mută jos", () => {
      if (ri === config.rows.length - 1) return;
      [config.rows[ri + 1], config.rows[ri]] = [config.rows[ri], config.rows[ri + 1]];
      buildEditor(); restart();
    }));
    box.append(smallBtn("🗑", "Șterge rândul", () => {
      config.rows.splice(ri, 1);
      buildEditor(); restart(); updateLabels();
    }));
    rowsBox.appendChild(box);
  });
}

$("btn-add-track").addEventListener("click", () => {
  const colors = ["#ffd75e", "#7ee787", "#c792ea", "#ff9e64", "#4dd0e1"];
  const id = "track" + Date.now().toString(36);
  config.tracks.push({
    id,
    name: "TRACK " + (config.tracks.length + 1),
    color: colors[config.tracks.length % colors.length],
  });
  config.rows.forEach((r) => (r[id] = null));
  buildEditor(); restart();
});
$("btn-add-row").addEventListener("click", () => {
  const row = {};
  config.tracks.forEach((t) => (row[t.id] = null));
  config.rows.push(row);
  buildEditor(); restart(); updateLabels();
});

// ---------- Configuratii salvate (localStorage) ----------
function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}; }
  catch { return {}; }
}
function refreshConfigList() {
  const list = $("config-list");
  list.innerHTML = "";
  const saved = loadSaved();
  const names = Object.keys(saved);
  if (!names.length) {
    const opt = el("option", null, "(nicio configurație salvată)");
    opt.value = "";
    list.appendChild(opt);
    return;
  }
  for (const name of names) {
    const opt = el("option", null, name);
    opt.value = name;
    list.appendChild(opt);
  }
}
$("btn-save-config").addEventListener("click", () => {
  const name = $("config-name").value.trim() || config.name || "Fără nume";
  config.name = name;
  const saved = loadSaved();
  saved[name] = structuredClone(config);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  refreshConfigList();
  $("config-list").value = name;
});
$("btn-load-config").addEventListener("click", () => {
  const name = $("config-list").value;
  const saved = loadSaved();
  if (name && saved[name]) applyConfig(saved[name]);
});
$("btn-delete-config").addEventListener("click", () => {
  const name = $("config-list").value;
  const saved = loadSaved();
  if (name && saved[name]) {
    delete saved[name];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    refreshConfigList();
  }
});
$("btn-sample").addEventListener("click", () => {
  currentSampleIndex = 0;
  sampleSelect.value = "0";
  applyConfig(SAMPLE);
});
$("btn-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = (config.name || "karaoke").replace(/[^\w-]+/g, "-") + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
});
$("import-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const cfg = JSON.parse(await file.text());
    if (!Array.isArray(cfg.tracks) || !Array.isArray(cfg.rows)) throw new Error("format");
    applyConfig(cfg);
  } catch {
    alert("Fișierul nu e o configurație Karaoke JS validă.");
  }
  e.target.value = "";
});

// ---------- Catalog, homepage și NSFW ----------
const sampleSelect = $("sample-select");
const homeView = $("home-view"), playerView = $("player-view");
const catalogSearch = $("catalog-search"), tagFilters = $("tag-filters");
const songGrid = $("song-grid"), catalogCount = $("catalog-count"), catalogEmpty = $("catalog-empty");
const nsfwToggle = $("nsfw-toggle"), nsfwModal = $("nsfw-modal"), nsfwForm = $("nsfw-form");
const sourceLink = $("source-link");
const nsfwAnswer = $("nsfw-answer"), nsfwError = $("nsfw-error");
const NSFW_SESSION_KEY = "karaoke-js-nsfw-unlocked";
let currentSampleIndex = 0;
let pendingNsfwSong = null;
const selectedTags = new Set();

SAMPLES.forEach((sample, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = (CATALOG_META[i]?.nsfw ? "🔞 " : "🎵 ") + sample.name;
  sampleSelect.appendChild(opt);
});
sampleSelect.value = "0"; // implicit în player: Domn, domn să-nălțăm

const normalizeText = (value) => String(value ?? "")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().trim();
const tagLabel = (id) => TAG_DEFS.find((tag) => tag.id === id)?.label ?? id;
// Link direct la melodie: #/melodie/<slug>, ca să poată fi dat share.
const songSlug = (index) => normalizeText(SAMPLES[index].name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const songIndexFromHash = () => {
  const match = location.hash.match(/^#\/melodie\/([a-z0-9-]+)$/);
  if (!match) return null;
  const index = SAMPLES.findIndex((_, i) => songSlug(i) === match[1]);
  return index >= 0 ? index : null;
};
let routingFromHash = false;
function setSongHash(index) {
  const hash = index == null ? "" : "#/melodie/" + songSlug(index);
  if (location.hash !== hash) history.pushState(null, "", location.pathname + location.search + hash);
}
const isNsfwUnlocked = () => {
  try { return sessionStorage.getItem(NSFW_SESSION_KEY) === "1"; }
  catch { return false; }
};
function setNsfwUnlocked(unlocked) {
  try {
    if (unlocked) sessionStorage.setItem(NSFW_SESSION_KEY, "1");
    else sessionStorage.removeItem(NSFW_SESSION_KEY);
  } catch {}
  nsfwToggle.checked = unlocked;
  renderCatalog();
}
function showHome() {
  stopAudio();
  stop("idle");
  countdownEl.textContent = "";
  overlay.hidden = true;
  editor.hidden = true;
  playerView.hidden = true;
  homeView.hidden = false;
  document.title = "Karaoke JS — cântă pe voci";
  if (!routingFromHash) setSongHash(null);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function updateSourceLink(index = currentSampleIndex) {
  const source = CATALOG_META[index]?.source;
  sourceLink.hidden = !source;
  if (source) sourceLink.href = source;
}
function showPlayer() {
  updateSourceLink();
  homeView.hidden = true;
  playerView.hidden = false;
  document.title = config.name + " · Karaoke JS";
  requestAnimationFrame(() => render(state === "done" ? totalSeconds() : state === "paused" ? pausedElapsed : 0));
}
function openSong(index) {
  const meta = CATALOG_META[index];
  if (meta?.nsfw && !isNsfwUnlocked()) {
    openNsfwGate(index);
    return;
  }
  currentSampleIndex = index;
  sampleSelect.value = String(index);
  applyConfig(SAMPLES[index]);
  if (!routingFromHash) setSongHash(index);
  showPlayer();
}
function openNsfwGate(songIndex = null) {
  pendingNsfwSong = songIndex;
  nsfwError.textContent = "";
  nsfwAnswer.value = "";
  nsfwModal.hidden = false;
  requestAnimationFrame(() => nsfwAnswer.focus());
}
function closeNsfwGate() {
  nsfwModal.hidden = true;
  pendingNsfwSong = null;
  if (!isNsfwUnlocked()) nsfwToggle.checked = false;
}
function renderTagFilters() {
  tagFilters.innerHTML = "";
  const all = el("button", "tag-chip", "Toate");
  all.type = "button";
  all.setAttribute("aria-pressed", selectedTags.size === 0 ? "true" : "false");
  all.addEventListener("click", () => { selectedTags.clear(); renderTagFilters(); renderCatalog(); });
  tagFilters.appendChild(all);

  for (const tag of TAG_DEFS) {
    const count = CATALOG_META.filter((meta) => meta.tags.includes(tag.id)).length;
    const chip = el("button", "tag-chip");
    chip.type = "button";
    chip.setAttribute("aria-pressed", selectedTags.has(tag.id) ? "true" : "false");
    chip.innerHTML = "";
    chip.append(document.createTextNode(tag.label));
    const small = el("small", null, count ? String(count) : "în curând");
    chip.appendChild(small);
    chip.disabled = count === 0;
    chip.title = count === 0 ? tag.label + " — în curând" : "Filtrează după " + tag.label;
    chip.addEventListener("click", () => {
      if (selectedTags.has(tag.id)) selectedTags.delete(tag.id);
      else selectedTags.add(tag.id);
      renderTagFilters();
      renderCatalog();
    });
    tagFilters.appendChild(chip);
  }
}
function songMatches(index) {
  const sample = SAMPLES[index], meta = CATALOG_META[index];
  if (![...selectedTags].every((tag) => meta.tags.includes(tag))) return false;
  const query = normalizeText(catalogSearch.value).replace(/[^a-z0-9]+/g, " ").trim();
  if (!query) return true;
  const haystack = normalizeText([
    sample.name, meta.artist, ...meta.tags, ...meta.tags.map(tagLabel),
    meta.nsfw ? "nsfw 18+ explicit" : "",
  ].join(" ")).replace(/[^a-z0-9]+/g, " ");
  const compact = haystack.replace(/\s+/g, "");
  return query.split(/\s+/).every((word) => haystack.includes(word) || compact.includes(word));
}
function renderCatalog() {
  const unlocked = isNsfwUnlocked();
  nsfwToggle.checked = unlocked;
  songGrid.innerHTML = "";
  const visible = SAMPLES.map((_, i) => i).filter(songMatches);
  catalogCount.textContent = visible.length === 1
    ? "1 melodie"
    : visible.length + " melodii";
  catalogEmpty.hidden = visible.length !== 0;

  for (const index of visible) {
    const sample = SAMPLES[index], meta = CATALOG_META[index];
    const locked = Boolean(meta.nsfw && !unlocked);
    const card = el("button", "song-card" + (locked ? " locked" : ""));
    card.type = "button";
    card.setAttribute("aria-label", (locked ? "Melodie 18+ blocată: " : "Deschide melodia: ") + sample.name);

    const top = el("div", "song-card-top");
    top.append(el("span", "song-icon", meta.icon), el("span", "song-duration", formatTime(meta.duration)));
    card.appendChild(top);
    if (meta.nsfw) card.appendChild(el("span", "nsfw-badge", "🔞"));
    card.append(el("h3", null, sample.name), el("p", "song-artist", meta.artist));
    const stars = "★".repeat(Math.round(meta.score)) + "☆".repeat(5 - Math.round(meta.score));
    const label = meta.score >= 4.8 ? "Karaoke perfect" : meta.score >= 4.2 ? "Foarte bun" : meta.score >= 3.5 ? "Bun · fun" : "Fun · voce ghid";
    const scoreEl = el("p", "song-score", stars + " " + meta.score.toFixed(1) + " · " + label);
    scoreEl.title = meta.quality;
    card.appendChild(scoreEl);

    const tags = el("div", "song-tags");
    for (const tagId of meta.tags) tags.appendChild(el("span", "song-tag", tagLabel(tagId)));
    if (meta.nsfw) tags.appendChild(el("span", "song-tag", "18+ · NSFW"));
    card.appendChild(tags);
    card.addEventListener("click", () => openSong(index));
    songGrid.appendChild(card);
  }
}

sampleSelect.addEventListener("change", () => {
  const index = Number(sampleSelect.value);
  if (CATALOG_META[index]?.nsfw && !isNsfwUnlocked()) {
    sampleSelect.value = String(currentSampleIndex);
    openNsfwGate(index);
    return;
  }
  currentSampleIndex = index;
  applyConfig(SAMPLES[index]);
  setSongHash(index);
  updateSourceLink(index);
  document.title = config.name + " · Karaoke JS";
});
catalogSearch.addEventListener("input", renderCatalog);
nsfwToggle.addEventListener("change", () => {
  if (nsfwToggle.checked) {
    if (!isNsfwUnlocked()) openNsfwGate(null);
  } else {
    setNsfwUnlocked(false);
  }
});
nsfwForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = normalizeText(nsfwAnswer.value).replace(/\s+/g, "");
  const accepted = new Set(["31martie", "31.03", "31/03"]);
  if (!accepted.has(answer)) {
    nsfwError.textContent = "Hmm, adulții știu asta 😄 Mai încearcă.";
    nsfwAnswer.select();
    return;
  }
  const songToOpen = pendingNsfwSong;
  nsfwModal.hidden = true;
  pendingNsfwSong = null;
  setNsfwUnlocked(true);
  if (songToOpen != null) openSong(songToOpen);
});
$("nsfw-cancel").addEventListener("click", closeNsfwGate);
nsfwModal.addEventListener("click", (event) => {
  if (event.target === nsfwModal) closeNsfwGate();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !nsfwModal.hidden) closeNsfwGate();
});
$("btn-home").addEventListener("click", showHome);
$("btn-open-editor-home").addEventListener("click", () => {
  const index = CATALOG_META[currentSampleIndex]?.nsfw && !isNsfwUnlocked() ? 0 : currentSampleIndex;
  openSong(index);
  editor.hidden = false;
});

// ---------- Share: copiază / trimite linkul melodiei curente ----------
$("btn-share").addEventListener("click", async () => {
  const url = location.origin + location.pathname + "#/melodie/" + songSlug(currentSampleIndex);
  const title = config.name + " · Karaoke JS";
  try {
    if (navigator.share) { await navigator.share({ title, url }); return; }
    throw new Error("no-share");
  } catch (err) {
    if (err?.name === "AbortError") return;
    try { await navigator.clipboard.writeText(url); $("btn-share").textContent = "✓ Link copiat"; }
    catch { prompt("Copiază linkul melodiei:", url); }
    setTimeout(() => { $("btn-share").textContent = "🔗 Share"; }, 2200);
  }
});

// ---------- Rutare din URL: #/melodie/<slug> deschide direct melodia ----------
function routeFromHash() {
  const index = songIndexFromHash();
  routingFromHash = true;
  try {
    if (index == null) { if (!playerView.hidden) showHome(); }
    else openSong(index);
  } finally { routingFromHash = false; }
}
window.addEventListener("hashchange", routeFromHash);
window.addEventListener("popstate", routeFromHash);

// ---------- Pornire: homepage întâi, sau melodia din link dacă există ----------
applyConfig(SAMPLE);
refreshConfigList();
renderTagFilters();
renderCatalog();
homeView.hidden = false;
playerView.hidden = true;
routeFromHash();
