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
    { id: "baieti", name: "BĂIEȚI", color: "#50afff" },
    { id: "fete", name: "FETE", color: "#ff6eaf" },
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
      "seconds": 13.88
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
      "seconds": 4.04
    },
    {
      "fete": null,
      "baieti": "Steaua sus răsare",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Ca o taină mare,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Steaua strălucește,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Și lumii vestește,",
      "seconds": 2.85
    },
    {
      "fete": "Că astăzi Curata,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Prea nevinovata,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Fecioara Maria,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Naște pe Mesia.",
      "baieti": null,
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
      "fete": null,
      "baieti": "Și dacă porniră,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Îndată-L găsiră,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "La Dânsul intrară,",
      "seconds": 2.85
    },
    {
      "fete": null,
      "baieti": "Și se închinară.",
      "seconds": 2.85
    },
    {
      "fete": "Cu daruri gătite,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Lui Hristos menite,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Lui fiecare,",
      "baieti": null,
      "seconds": 2.85
    },
    {
      "fete": "Bucurie mare.",
      "baieti": null,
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
      "fete": "⏸ Final",
      "baieti": "⏸ Final",
      "seconds": 9.4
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

const SAMPLES = [SAMPLE, SAMPLE2, SAMPLE3, SAMPLE4, SAMPLE5, SAMPLE6, SAMPLE7];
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
function audioSrc() {
  if (!config.audio) return null;
  return window[config.audio] || config.audio;
}
function ensureAudio() {
  const src = audioSrc();
  if (!src) return null;
  if (!audioEl || audioEl.dataset.srcKey !== config.audio) {
    if (audioEl) audioEl.pause();
    audioEl = new Audio(src);
    audioEl.dataset.srcKey = config.audio;
    audioEl.preload = "auto";
  }
  return audioEl;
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
function seekTo(seconds) {
  const target = Math.min(totalSeconds(), Math.max(0, seconds));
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
function play() {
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
function applyConfig(cfg) {
  config = structuredClone(cfg);
  lineSlider.value = Math.min(8, config.defaultLineSeconds ?? 1.9);
  lineNumber.value = config.defaultLineSeconds ?? 1.9;
  prepSlider.value = config.prepSeconds ?? 5;
  $("config-name").value = config.name ?? "";
  updateLabels();
  buildEditor();
  restart();
}

playBtn.addEventListener("click", () => (state === "playing" ? pause() : play()));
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
$("btn-sample").addEventListener("click", () => applyConfig(SAMPLE));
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

// ---------- Meniu de sample-uri ----------
const sampleSelect = $("sample-select");
SAMPLES.forEach((sample, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = "🎵 " + sample.name;
  sampleSelect.appendChild(opt);
});
sampleSelect.value = "0"; // implicit: Domn, domn să-nălțăm
sampleSelect.addEventListener("change", () => {
  applyConfig(SAMPLES[Number(sampleSelect.value)]);
});

// ---------- Pornire ----------
applyConfig(SAMPLE);
refreshConfigList();
