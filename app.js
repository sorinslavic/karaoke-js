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

const SAMPLE = {"name": "Domn, domn să-nălțăm", "prepSeconds": 2.75, "defaultLineSeconds": 2.22, "audio": "DOMN_DOMN_AUDIO", "voiceAudio": "DOMN_DOMN_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "baieti", "name": "BĂIEȚI", "color": "#50afff"}, {"id": "fete", "name": "FETE", "color": "#ff6eaf"}], "rows": [{"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.38}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.38}, {"baieti": "Domn, domn să-nălțăm", "fete": "Am plecat să colindăm", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Când boierii nu-s acasă", "fete": "Când boierii nu-s acasă", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Când boierii nu-s acasă", "fete": "Când boierii nu-s acasă", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "C-au plecat la vânătoare", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Să vâneze căprioare", "fete": "Să vâneze căprioare", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Să vâneze căprioare", "fete": "Să vâneze căprioare", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Căprioare n-au vânat", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Și-au vânat un iepuraș", "fete": "Și-au vânat un iepuraș", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Și-au vânat un iepuraș", "fete": "Și-au vânat un iepuraș", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Să facă din blana lui", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Veșmânt frumos Domnului", "fete": "Veșmânt frumos Domnului", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Veșmânt frumos Domnului", "fete": "Veșmânt frumos Domnului", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": "Domn, domn să-nălțăm", "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "Domn, domn să-nălțăm", "fete": null, "seconds": 2.22}, {"baieti": "⏸ Final", "fete": "⏸ Final", "seconds": 5.51}]};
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

const SAMPLE3 = {"name": "Iată vin colindători", "prepSeconds": 5.25, "defaultLineSeconds": 1.86, "audio": "IATA_AUDIO", "voiceAudio": "IATA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "fundal", "name": "FUNDAL", "color": "#f5c542"}, {"id": "fete", "name": "FETE", "color": "#ff6eaf"}, {"id": "baieti", "name": "BĂIEȚI", "color": "#50afff"}], "rows": [{"fundal": "Colinde, Colinde, Colinde", "fete": "Iată vin colindători", "baieti": null, "seconds": 3.0}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 2.55}, {"fundal": "Colinde, Colinde", "fete": "Noaptea pe la cântători", "baieti": null, "seconds": 1.53}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.56}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.51}, {"fundal": "Colinde", "fete": "⏸ Pauză", "baieti": "⏸ Pauză", "seconds": 1.02}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Și ei vin mereu, mereu", "baieti": null, "seconds": 3.0}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 2.55}, {"fundal": "Colinde, Colinde", "fete": "Și-L aduc pe Dumnezeu", "baieti": null, "seconds": 1.53}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.56}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.51}, {"fundal": "Colinde", "fete": "⏸ Pauză", "baieti": "⏸ Pauză", "seconds": 1.02}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Dumnezeu adevărat", "baieti": null, "seconds": 3.0}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 2.55}, {"fundal": "Colinde, Colinde", "fete": "Soare-n raze luminat", "baieti": null, "seconds": 1.53}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.56}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.51}, {"fundal": "Colinde", "fete": "⏸ Pauză", "baieti": "⏸ Pauză", "seconds": 1.02}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Cum e bine să trăim", "baieti": null, "seconds": 3.0}, {"fundal": "Colinde, Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 2.55}, {"fundal": "Colinde, Colinde", "fete": "Prin El să ne mântuim", "baieti": null, "seconds": 1.53}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.56}, {"fundal": "Colinde, Colinde", "fete": "Florile dalbe", "baieti": "Florile dalbe", "seconds": 1.51}, {"fundal": "Colinde", "fete": "⏸ Pauză", "baieti": "⏸ Pauză", "seconds": 1.02}, {"fundal": "⏸ Final", "fete": "⏸ Final", "baieti": "⏸ Final", "seconds": 7.03}]};
const SAMPLE4 = {
  "name": "Jingle Bells",
  "prepSeconds": 7,
  "defaultLineSeconds": 2.61,
  "audio": "JINGLE_AUDIO", "voiceAudio": "JINGLE_VOICE_AUDIO",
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
  "audio": "LAST_CHRISTMAS_AUDIO", "voiceAudio": "LAST_CHRISTMAS_VOICE_AUDIO",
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

const SAMPLE7 = {"name": "Deschide ușa, creștine", "prepSeconds": 8.7, "defaultLineSeconds": 5.03, "audio": "DESCHIDE_USA_AUDIO", "voiceAudio": "DESCHIDE_USA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "fete", "name": "FETE", "color": "#ff6eaf"}, {"id": "baieti", "name": "BĂIEȚI", "color": "#50afff"}], "rows": [{"fete": "Deschide ușa, creștine", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Deschide ușa, creștine", "seconds": 5.03}, {"fete": "Că venim și noi la tine", "baieti": "Că venim și noi la tine", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Noi la Viflaim am fost", "seconds": 5.03}, {"fete": "Noi la Viflaim am fost", "baieti": null, "seconds": 5.03}, {"fete": "Unde s-a născut Hristos", "baieti": "Unde s-a născut Hristos", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "Și-am văzut și pe-a Sa mamă", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Și-am văzut și pe-a Sa mamă", "seconds": 5.03}, {"fete": "Pe care Maria o cheamă", "baieti": "Pe care Maria o cheamă", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Cum umblă din casă-n casă", "seconds": 5.03}, {"fete": "Cum umblă din casă-n casă", "baieti": null, "seconds": 5.03}, {"fete": "Ca pe Fiul să-L nască", "baieti": "Ca pe Fiul să-L nască", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "Umblă-n jos și umblă-n sus", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Umblă-n jos și umblă-n sus", "seconds": 5.03}, {"fete": "Ca să-L nască pe Iisus", "baieti": "Ca să-L nască pe Iisus", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Umblă-n sus și umblă-n jos", "seconds": 5.03}, {"fete": "Umblă-n sus și umblă-n jos", "baieti": null, "seconds": 5.03}, {"fete": "Ca să-L nască pe Hristos", "baieti": "Ca să-L nască pe Hristos", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "Tot umblând găsi apoi", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Tot umblând găsi apoi", "seconds": 5.03}, {"fete": "Un staul mândru de oi", "baieti": "Un staul mândru de oi", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Îngerii din cer coboară", "seconds": 5.03}, {"fete": "Îngerii din cer coboară", "baieti": null, "seconds": 5.03}, {"fete": "Staulul de-l înconjoară", "baieti": "Staulul de-l înconjoară", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "Îngerii cu flori în mână", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Îngerii cu flori în mână", "seconds": 5.03}, {"fete": "Împletesc mândră cunună", "baieti": "Împletesc mândră cunună", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Pe cunună-i scris frumos", "seconds": 5.03}, {"fete": "Pe cunună-i scris frumos", "baieti": null, "seconds": 5.03}, {"fete": "Astăzi s-a născut Hristos", "baieti": "Astăzi s-a născut Hristos", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "Pe cunună-i scris așa", "baieti": null, "seconds": 5.03}, {"fete": null, "baieti": "Pe cunună-i scris așa", "seconds": 5.03}, {"fete": "Că s-a născut Mesia", "baieti": "Că s-a născut Mesia", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": null, "baieti": "Care cu puterea Sa", "seconds": 5.03}, {"fete": "Care cu puterea Sa", "baieti": null, "seconds": 5.03}, {"fete": "Va împărți lumea", "baieti": "Va împărți lumea", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 5.03}, {"fete": "La mulți ani, mulți ani cu bine", "baieti": "La mulți ani, mulți ani cu bine", "seconds": 10.0}, {"fete": "⏸ Final", "baieti": "⏸ Final", "seconds": 3.87}]};
const SAMPLE8 = {
  "name": "Leru-i ler",
  "prepSeconds": 5.8,
  "defaultLineSeconds": 6.5,
  "audio": "LERUI_LER_AUDIO", "voiceAudio": "LERUI_LER_VOICE_AUDIO",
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
  "audio": "MOS_CRACIUN_AUDIO", "voiceAudio": "MOS_CRACIUN_VOICE_AUDIO",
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
  "audio": "FELIZ_AUDIO", "voiceAudio": "FELIZ_NAVIDAD_VOICE_AUDIO",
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
  "audio": "BUG_MAFIA_AUDIO", "voiceAudio": "BUG_MAFIA_VOICE_AUDIO",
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
  "audio": "TREI_SE_AUDIO", "voiceAudio": "TREI_SE_VOICE_AUDIO",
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
  "audio": "OZONE_AUDIO", "voiceAudio": "OZONE_VOICE_AUDIO",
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
  "audio": "YMCA_AUDIO", "voiceAudio": "YMCA_VOICE_AUDIO",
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
  "audio": "ROOF_AUDIO", "voiceAudio": "ROOF_VOICE_AUDIO",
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
  "audio": "DOGS_AUDIO", "voiceAudio": "DOGS_VOICE_AUDIO",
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

const SAMPLE26 = {"name": "Acasă", "prepSeconds": 12.31, "defaultLineSeconds": 3.0, "audio": "SMILEY_ACASA_AUDIO", "voiceAudio": "SMILEY_ACASA_VOICE_AUDIO", "tracks": [{"id": "smiley", "name": "SMILEY", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"smiley": "Poți spune că sunt doar un om", "cor": null, "seconds": 3.44}, {"smiley": "Că povestea mea-i ca toate celelalte", "cor": null, "seconds": 3.04}, {"smiley": "M-am născut, trăiesc și-o să mor", "cor": null, "seconds": 3.08}, {"smiley": "Și voi fi judecat după fapte", "cor": null, "seconds": 3.2}, {"smiley": "Dar sigur am drumul meu", "cor": null, "seconds": 2.92}, {"smiley": "Nu am niciun semn de întrebare", "cor": null, "seconds": 3.08}, {"smiley": "Câteodată e greu să fiu eu", "cor": null, "seconds": 2.68}, {"smiley": "Dar nu vreau să fiu un oarecare", "cor": null, "seconds": 3.0}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.52}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.36}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.64}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.48}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.52}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.52}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.48}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.48}, {"smiley": null, "cor": null, "seconds": 12.6}, {"smiley": "Și-atâta timp cât mai respir", "cor": null, "seconds": 2.12}, {"smiley": "Vreau să rămân copil", "cor": null, "seconds": 1.24}, {"smiley": "Vreau să mă bucur de viață", "cor": null, "seconds": 1.44}, {"smiley": "Că nu se știe când mai vin", "cor": null, "seconds": 2.16}, {"smiley": "Vreau să beau cât se cuvine", "cor": null, "seconds": 1.92}, {"smiley": "Să stau cu cine-mi vine", "cor": null, "seconds": 1.28}, {"smiley": "Să-mi iubesc prietenii așa cum mă iubesc pe mine", "cor": null, "seconds": 3.44}, {"smiley": "Vreau să gust din plăcere", "cor": null, "seconds": 2.0}, {"smiley": "Să trec peste durere", "cor": null, "seconds": 1.72}, {"smiley": "Știi că viața oferă doar celui care cere", "cor": null, "seconds": 4.56}, {"smiley": "Celui care cere", "cor": "Celui care cere", "seconds": 3.36}, {"smiley": "Și-mi vine câteodată să plec", "cor": null, "seconds": 1.92}, {"smiley": "S-o las baltă de tot", "cor": null, "seconds": 4.04}, {"smiley": "Dar atunci îmi amintesc că în viață nu există", "cor": null, "seconds": 3.04}, {"smiley": "„Nu pot!”", "cor": "„Nu pot!”", "seconds": 2.8}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.4}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.44}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.52}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.56}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.48}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.36}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.56}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.6}, {"smiley": null, "cor": null, "seconds": 11.96}, {"smiley": "Și-mi vine câteodată să plec", "cor": null, "seconds": 2.2}, {"smiley": "S-o las baltă de tot", "cor": null, "seconds": 4.2}, {"smiley": "Dar atunci îmi amintesc că în viață nu există", "cor": null, "seconds": 2.96}, {"smiley": "„Nu pot!”", "cor": "„Nu pot!”", "seconds": 2.64}, {"smiley": null, "cor": null, "seconds": 12.0}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.52}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.48}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.52}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.52}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.44}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.4}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.64}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.52}, {"smiley": null, "cor": null, "seconds": 11.96}, {"smiley": "Vreau să cânt, să visez și să râd", "cor": "Vreau să cânt, să visez și să râd", "seconds": 2.56}, {"smiley": "Să nu uit să mă joc câteodată", "cor": "Să nu uit să mă joc câteodată", "seconds": 3.32}, {"smiley": "Și-atunci când în lume voi pleca", "cor": "Și-atunci când în lume voi pleca", "seconds": 2.6}, {"smiley": "Să nu uit să mă-ntorc acasă", "cor": "Să nu uit să mă-ntorc acasă", "seconds": 3.52}, {"smiley": null, "cor": null, "seconds": 1.73}]};
const SAMPLE27 = {"name": "De unde vii la ora asta", "prepSeconds": 20.68, "defaultLineSeconds": 4.7, "audio": "SMILEY_DE_UNDE_VII_AUDIO", "voiceAudio": "SMILEY_DE_UNDE_VII_VOICE_AUDIO", "tracks": [{"id": "smiley", "name": "SMILEY", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"smiley": "E trecut de 2 noaptea, când străpunge liniștea", "cor": null, "seconds": 4.06}, {"smiley": "O bătaie repetată insistând la ușa mea", "cor": null, "seconds": 4.73}, {"smiley": "Credeam că rămăsese descuiat, mai devreme așa era", "cor": null, "seconds": 4.9}, {"smiley": "Dar probabil mai devreme eu credeam că mă iubea", "cor": null, "seconds": 4.86}, {"smiley": "Și mă îndrept spre ușă să mă uit pe vizor", "cor": null, "seconds": 4.9}, {"smiley": "Tu îți cauți cheia rătăcită, crezând că eu dorm", "cor": null, "seconds": 4.89}, {"smiley": "Dar stai liniștită, am vrut să te aștept", "cor": null, "seconds": 4.51}, {"smiley": "Nu mai ești binevenită, am deschis doar să te întreb", "cor": null, "seconds": 4.91}, {"smiley": "De unde vii la ora asta? Pe unde ai umblat?", "cor": "De unde vii la ora asta? Pe unde ai umblat?", "seconds": 4.67}, {"smiley": "Vii cu haina șifonată și cu părul deranjat!", "cor": "Vii cu haina șifonată și cu părul deranjat!", "seconds": 4.95}, {"smiley": "Ai uitat unde ți-e casa, și de mine ai uitat", "cor": "Ai uitat unde ți-e casa, și de mine ai uitat", "seconds": 4.72}, {"smiley": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "cor": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "seconds": 4.88}, {"smiley": "De unde vii la ora asta? Pe unde ai umblat?", "cor": "De unde vii la ora asta? Pe unde ai umblat?", "seconds": 4.73}, {"smiley": "Vii cu haina șifonată și cu părul deranjat!", "cor": "Vii cu haina șifonată și cu părul deranjat!", "seconds": 4.68}, {"smiley": "Ai uitat unde ți-e casa, și de mine ai uitat", "cor": "Ai uitat unde ți-e casa, și de mine ai uitat", "seconds": 4.88}, {"smiley": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "cor": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "seconds": 4.93}, {"smiley": "Când numai amintirea are glas, nu vreau să mai aud", "cor": null, "seconds": 4.84}, {"smiley": "Ești tăcută, rușinată și amorul tău e surd", "cor": null, "seconds": 4.7}, {"smiley": "Și când răspunsul este evident, lași ochii în pământ", "cor": null, "seconds": 4.95}, {"smiley": "Iar tăcerea ta îmi spune mai mult decât un cuvânt", "cor": null, "seconds": 4.47}, {"smiley": "Și mă-ndrept spre ușă să mă uit pe vizor", "cor": null, "seconds": 4.91}, {"smiley": "Tu îți cauți cheia rătăcită, crezând că eu dorm", "cor": null, "seconds": 4.95}, {"smiley": "Dar stai liniștită, am vrut să te aștept", "cor": null, "seconds": 4.71}, {"smiley": "Nu mai ești binevenită, am deschis doar să te întreb", "cor": null, "seconds": 4.43}, {"smiley": "De unde vii la ora asta? Pe unde ai umblat?", "cor": "De unde vii la ora asta? Pe unde ai umblat?", "seconds": 4.94}, {"smiley": "Vii cu haina șifonată și cu părul deranjat!", "cor": "Vii cu haina șifonată și cu părul deranjat!", "seconds": 4.93}, {"smiley": "Ai uitat unde ți-e casa, și de mine ai uitat", "cor": "Ai uitat unde ți-e casa, și de mine ai uitat", "seconds": 4.83}, {"smiley": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "cor": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "seconds": 6.48}, {"smiley": null, "cor": null, "seconds": 17.8}, {"smiley": "De unde vii la ora asta? Pe unde ai umblat?", "cor": "De unde vii la ora asta? Pe unde ai umblat?", "seconds": 5.59}, {"smiley": "Vii cu haina șifonată și cu părul deranjat!", "cor": "Vii cu haina șifonată și cu părul deranjat!", "seconds": 3.85}, {"smiley": "Ai uitat unde ți-e casa, și de mine ai uitat", "cor": "Ai uitat unde ți-e casa, și de mine ai uitat", "seconds": 5.3}, {"smiley": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "cor": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "seconds": 4.49}, {"smiley": "De unde vii la ora asta? Pe unde ai umblat?", "cor": "De unde vii la ora asta? Pe unde ai umblat?", "seconds": 4.46}, {"smiley": "Vii cu haina șifonată și cu părul deranjat!", "cor": "Vii cu haina șifonată și cu părul deranjat!", "seconds": 4.96}, {"smiley": "Ai uitat unde ți-e casa, și de mine ai uitat", "cor": "Ai uitat unde ți-e casa, și de mine ai uitat", "seconds": 4.65}, {"smiley": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "cor": "Ia-ți amintirile și du-te, că la mine e-ncuiat", "seconds": 4.69}, {"smiley": null, "cor": null, "seconds": 4.21}]};
const SAMPLE28 = {"name": "Baby", "prepSeconds": 18.1, "defaultLineSeconds": 6.5, "audio": "IRIS_BABY_AUDIO", "voiceAudio": "IRIS_BABY_VOICE_AUDIO", "tracks": [{"id": "cristi", "name": "CRISTI", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffd166"}], "rows": [{"cristi": "Cât am fost de singur, tu nu ai știut", "cor": null, "seconds": 6.2}, {"cristi": "Ți-ai ferit mereu privirea, de la început", "cor": null, "seconds": 9.4}, {"cristi": "Anii trec și viața merge iar", "cor": null, "seconds": 6.4}, {"cristi": "Te caut zi și noapte, te caut, dar știu că e-n zadar", "cor": null, "seconds": 10.3}, {"cristi": null, "cor": null, "seconds": 6.3}, {"cristi": "Baby, știu acum că mergi să întâlnești", "cor": null, "seconds": 6.4}, {"cristi": "Un străin ce te va duce la casa din povești", "cor": null, "seconds": 9.0}, {"cristi": "Ce noroc, ce mare nenoroc", "cor": null, "seconds": 6.6}, {"cristi": "Că timpul stinge totul, dar focul naște foc", "cor": null, "seconds": 8.8}, {"cristi": "Mai dă o zi din viața ta", "cor": null, "seconds": 8.0}, {"cristi": "Acelui om care-ți spunea", "cor": null, "seconds": 8.1}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 6.3}, {"cristi": "Ca un răsărit de soare, după noaptea grea", "cor": "Ca un răsărit de soare, după noaptea grea", "seconds": 9.6}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 6.4}, {"cristi": "Ești unica iubire, unica iubire", "cor": "Ești unica iubire, unica iubire", "seconds": 8.1}, {"cristi": null, "cor": null, "seconds": 4.3}, {"cristi": "E toamnă-n viața mea, totul este scrum", "cor": null, "seconds": 7.8}, {"cristi": "Știam că vei pleca, dar lasă-mă să-ți spun", "cor": null, "seconds": 8.0}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 6.6}, {"cristi": "Ești unica iubire, chiar și ultima", "cor": "Ești unica iubire, chiar și ultima", "seconds": 9.8}, {"cristi": null, "cor": null, "seconds": 35.2}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 5.7}, {"cristi": "Ca un răsărit de soare, după noaptea grea", "cor": "Ca un răsărit de soare, după noaptea grea", "seconds": 9.5}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 6.7}, {"cristi": "Ești unica iubire, chiar și ultima", "cor": "Ești unica iubire, chiar și ultima", "seconds": 9.1}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 6.3}, {"cristi": "Ca un răsărit de soare, după noaptea grea", "cor": "Ca un răsărit de soare, după noaptea grea", "seconds": 10.2}, {"cristi": "Baby, baby, baby, tu vei fi a mea", "cor": "Baby, baby, baby, tu vei fi a mea", "seconds": 5.8}, {"cristi": "Ești unica iubire, unica iubire... ultima", "cor": "Ești unica iubire, unica iubire... ultima", "seconds": 10.5}, {"cristi": null, "cor": null, "seconds": 10.2}, {"cristi": "Tu vei fi a mea", "cor": "Tu vei fi a mea", "seconds": 5.8}, {"cristi": null, "cor": null, "seconds": 4.64}]};
const SAMPLE29 = {"name": "Somn bizar", "prepSeconds": 31.94, "defaultLineSeconds": 2.0, "audio": "IRIS_SOMN_BIZAR_AUDIO", "voiceAudio": "IRIS_SOMN_BIZAR_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#ffc857"}, {"id": "cor", "name": "COR", "color": "#a98bff"}], "rows": [{"solo": "Nu pricepi că n-ai ce să-mi mai dai?", "cor": null, "seconds": 6.78}, {"solo": "Nu-nțelegi că nu poți tot să ai?", "cor": null, "seconds": 7.65}, {"solo": "Chiar nu vezi că ei nu te mai vor?", "cor": null, "seconds": 3.64}, {"solo": "Chiar nu simți durerea-n ochii lor?", "cor": null, "seconds": 3.92}, {"solo": "Chiar nu vrei să dai din tot ce ai?", "cor": null, "seconds": 7.59}, {"solo": "Planul tău de la-nceput", "cor": null, "seconds": 3.42}, {"solo": "S-a născut dintr-un strănut!", "cor": null, "seconds": 3.47}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.33}, {"solo": "Nici că-ți imaginezi!", "cor": "Nici că-ți imaginezi!", "seconds": 1.54}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.13}, {"solo": "Tu nu poți să visezi!", "cor": "Tu nu poți să visezi!", "seconds": 1.77}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.1}, {"solo": "Doar perna ta o vezi!", "cor": "Doar perna ta o vezi!", "seconds": 1.68}, {"solo": "Vrei să dormi și dormi", "cor": "Vrei să dormi și dormi", "seconds": 2.48}, {"solo": "Și nici că vrei să-i crezi!", "cor": "Și nici că vrei să-i crezi!", "seconds": 2.35}, {"solo": "Ei se uită-n urmă cum te stingi,", "cor": null, "seconds": 6.65}, {"solo": "Ochii lor te-au prins acum în chingi!", "cor": null, "seconds": 7.97}, {"solo": "Chiar nu știi că ești un zar", "cor": null, "seconds": 3.88}, {"solo": "Aruncat de-un orb bizar?", "cor": null, "seconds": 3.86}, {"solo": "Sufletul ți-l bei c-un pai!", "cor": null, "seconds": 7.57}, {"solo": "Planul tău de la-nceput", "cor": null, "seconds": 3.6}, {"solo": "E doar un strănut!", "cor": null, "seconds": 3.22}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.44}, {"solo": "Nici că-ți imaginezi!", "cor": "Nici că-ți imaginezi!", "seconds": 1.56}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.34}, {"solo": "Tu nu poți să visezi!", "cor": "Tu nu poți să visezi!", "seconds": 1.46}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.11}, {"solo": "Doar perna ta o vezi!", "cor": "Doar perna ta o vezi!", "seconds": 1.84}, {"solo": "Vrei să dormi și dormi", "cor": "Vrei să dormi și dormi", "seconds": 2.4}, {"solo": "Și nici că vrei să-i crezi!", "cor": "Și nici că vrei să-i crezi!", "seconds": 1.77}, {"solo": "Vrei, tu vrei... daaa!", "cor": null, "seconds": 9.14}, {"solo": null, "cor": null, "seconds": 19.34}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 1.97}, {"solo": "Nici că-ți imaginezi!", "cor": "Nici că-ți imaginezi!", "seconds": 1.72}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.03}, {"solo": "Tu nu poți să visezi!", "cor": "Tu nu poți să visezi!", "seconds": 1.69}, {"solo": "Vrei să dormi și dormi,", "cor": "Vrei să dormi și dormi,", "seconds": 2.2}, {"solo": "Doar perna ta o vezi!", "cor": "Doar perna ta o vezi!", "seconds": 1.85}, {"solo": "Vrei să dormi și dormi", "cor": "Vrei să dormi și dormi", "seconds": 2.26}, {"solo": "Și nici că vrei să-i crezi!", "cor": "Și nici că vrei să-i crezi!", "seconds": 1.64}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 3.9}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 3.9}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 3.9}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 2.6}, {"solo": null, "cor": null, "seconds": 5.4}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 3.2}, {"solo": "Vrei să dormi și dormi!", "cor": "Vrei să dormi și dormi!", "seconds": 3.1}, {"solo": null, "cor": null, "seconds": 7.8}]};
const SAMPLE30 = {"name": "Dacă ploaia s-ar opri", "prepSeconds": 40.88, "defaultLineSeconds": 4.9, "audio": "CARGO_PLOAIA_AUDIO", "voiceAudio": "CARGO_PLOAIA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Dacă pleci, ușa nu o mai închide", "cor": null, "seconds": 8.75}, {"solo": "Sper să treci poate mâine pe aici", "cor": null, "seconds": 9.27}, {"solo": "Te petrec și mă uit la tine", "cor": null, "seconds": 5.02}, {"solo": "Parcă pierd ceva din mine", "cor": null, "seconds": 4.11}, {"solo": "Zău, îmi e greu", "cor": null, "seconds": 7.95}, {"solo": "Poate dacă ploaia s-ar opri", "cor": null, "seconds": 4.59}, {"solo": "Și din cer n-o să mai cadă lacrimi", "cor": null, "seconds": 5.18}, {"solo": "Stele ar răsări, tu ai veni", "cor": null, "seconds": 8.34}, {"solo": "Supărat sunt, Doamne, iar!", "cor": null, "seconds": 4.34}, {"solo": "Stau în cârciumă să-mi înec amarul", "cor": null, "seconds": 5.04}, {"solo": "Beau și te aștept până la zi", "cor": null, "seconds": 7.99}, {"solo": "Plouă încet, încet", "cor": "Plouă încet, încet", "seconds": 4.19}, {"solo": "Plouă și-mi este dor", "cor": "Plouă și-mi este dor", "seconds": 4.58}, {"solo": "De ochii tăi căprui", "cor": "De ochii tăi căprui", "seconds": 4.32}, {"solo": "Îmi e dor", "cor": "Îmi e dor", "seconds": 4.1}, {"solo": "Plouă încet, încet", "cor": "Plouă încet, încet", "seconds": 4.65}, {"solo": "Plouă și-mi este dor", "cor": "Plouă și-mi este dor", "seconds": 4.66}, {"solo": "De ochii tăi, să mor", "cor": "De ochii tăi, să mor", "seconds": 4.41}, {"solo": "Îmi e dor", "cor": "Îmi e dor", "seconds": 4.75}, {"solo": "Te aștept să te întorci din nou la mine", "cor": null, "seconds": 9.06}, {"solo": "Chipul tău și de ochii tăi mi-e dor", "cor": null, "seconds": 8.97}, {"solo": "Poza ta din sertar o scot", "cor": null, "seconds": 5.36}, {"solo": "Nu mă uit la ea, nu pot", "cor": null, "seconds": 4.32}, {"solo": "Zău, îmi e greu!", "cor": null, "seconds": 7.48}, {"solo": "Poate dacă ploaia s-ar opri", "cor": null, "seconds": 4.86}, {"solo": "Și din cer n-o să mai cadă lacrimi", "cor": null, "seconds": 5.32}, {"solo": "Stele ar răsări, tu ai veni", "cor": null, "seconds": 8.1}, {"solo": "Supărat sunt, Doamne, iar!", "cor": null, "seconds": 4.6}, {"solo": "Stau în cârciumă să-mi înec amarul", "cor": null, "seconds": 4.93}, {"solo": "Beau și te aștept până la zi", "cor": null, "seconds": 7.61}, {"solo": "Poate dacă ploaia s-ar opri", "cor": null, "seconds": 5.25}, {"solo": "Și din cer n-o să mai cadă lacrimi", "cor": null, "seconds": 4.77}, {"solo": "Stele ar răsări, tu ai veni", "cor": null, "seconds": 8.59}, {"solo": "Supărat sunt, Doamne, iar!", "cor": null, "seconds": 4.26}, {"solo": "Stau în cârciumă să-mi înec amarul", "cor": null, "seconds": 5.19}, {"solo": "Beau și te aștept până la zi", "cor": null, "seconds": 7.43}, {"solo": "Plouă încet, încet", "cor": "Plouă încet, încet", "seconds": 6.96}, {"solo": "Plouă și-mi este dor", "cor": "Plouă și-mi este dor", "seconds": 4.38}, {"solo": "De ochii tăi căprui", "cor": "De ochii tăi căprui", "seconds": 4.56}, {"solo": "Îmi e dor", "cor": "Îmi e dor", "seconds": 4.39}, {"solo": "Plouă încet, încet", "cor": "Plouă încet, încet", "seconds": 4.31}, {"solo": "Plouă și-mi este dor", "cor": "Plouă și-mi este dor", "seconds": 4.47}, {"solo": "De ochii tăi, să mor", "cor": "De ochii tăi, să mor", "seconds": 5.48}, {"solo": "Îmi e dor", "cor": "Îmi e dor", "seconds": 6.08}, {"solo": null, "cor": null, "seconds": 9.73}]};
const SAMPLE31 = {"name": "Ziua vrăjitoarelor", "prepSeconds": 76.4, "defaultLineSeconds": 3.9, "audio": "CARGO_ZIUA_AUDIO", "voiceAudio": "CARGO_ZIUA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Într-o zi de joi, că așa-i la noi", "cor": null, "seconds": 2.88}, {"solo": "Seara se lăsa fără folos", "cor": null, "seconds": 3.8}, {"solo": "Parcă nu-i așa și e altceva", "cor": null, "seconds": 3.21}, {"solo": "Norii se lăsau până jos", "cor": null, "seconds": 4.19}, {"solo": null, "cor": null, "seconds": 13.32}, {"solo": "Frunzele foșneau, câinii toți urlau", "cor": null, "seconds": 3.23}, {"solo": "Că se arătau vârcolaci", "cor": null, "seconds": 3.54}, {"solo": "Iată ielele, vrăjitoarele", "cor": null, "seconds": 3.2}, {"solo": "Ursitoarele și un vraci", "cor": null, "seconds": 3.89}, {"solo": "Azi e ziua lor, ziua ielelor, vrăjitoarelor, până-n zori", "cor": "Azi e ziua lor, ziua ielelor, vrăjitoarelor, până-n zori", "seconds": 6.75}, {"solo": "Iată se pornesc și se sfătuiesc, oalele pocnesc cu licori", "cor": "Iată se pornesc și se sfătuiesc, oalele pocnesc cu licori", "seconds": 6.93}, {"solo": "Boabe și furnici, ierburi și urzici, tot ce e aici, mâna lor", "cor": "Boabe și furnici, ierburi și urzici, tot ce e aici, mâna lor", "seconds": 6.68}, {"solo": "Dragoste și vis, iad și paradis", "cor": "Dragoste și vis, iad și paradis", "seconds": 3.55}, {"solo": "În palmă ți-au scris soarta ta", "cor": "În palmă ți-au scris soarta ta", "seconds": 4.0}, {"solo": null, "cor": null, "seconds": 14.64}, {"solo": "O, o, o, ai un mare noroc!", "cor": "O, o, o, ai un mare noroc!", "seconds": 5.44}, {"solo": "O, o, o, ghinioane deloc!", "cor": "O, o, o, ghinioane deloc!", "seconds": 7.03}, {"solo": "Tot ce vezi, să nu crezi că așa ți-e soarta", "cor": "Tot ce vezi, să nu crezi că așa ți-e soarta", "seconds": 7.15}, {"solo": "Poți să-ntrebi, dacă vrei, vrăjitoarele", "cor": "Poți să-ntrebi, dacă vrei, vrăjitoarele", "seconds": 7.4}, {"solo": null, "cor": null, "seconds": 26.96}, {"solo": "Azi e ziua lor, ziua ielelor, vrăjitoarelor, până-n zori", "cor": "Azi e ziua lor, ziua ielelor, vrăjitoarelor, până-n zori", "seconds": 6.76}, {"solo": "Iată se pornesc și se sfătuiesc, oalele pocnesc cu licori", "cor": "Iată se pornesc și se sfătuiesc, oalele pocnesc cu licori", "seconds": 6.71}, {"solo": "Boabe și furnici, ierburi și urzici, tot ce e aici, mâna lor", "cor": "Boabe și furnici, ierburi și urzici, tot ce e aici, mâna lor", "seconds": 6.75}, {"solo": "Dragoste și vis, iad și paradis", "cor": "Dragoste și vis, iad și paradis", "seconds": 3.48}, {"solo": "În palmă ți-au scris soarta ta", "cor": "În palmă ți-au scris soarta ta", "seconds": 4.93}, {"solo": "O, o, o, ai un mare noroc!", "cor": "O, o, o, ai un mare noroc!", "seconds": 5.45}, {"solo": "O, o, o, ghinioane deloc!", "cor": "O, o, o, ghinioane deloc!", "seconds": 7.42}, {"solo": "Tot ce vezi, să nu crezi că așa ți-e soarta", "cor": "Tot ce vezi, să nu crezi că așa ți-e soarta", "seconds": 6.92}, {"solo": "Poți să-ntrebi, dacă vrei, vrăjitoarele", "cor": "Poți să-ntrebi, dacă vrei, vrăjitoarele", "seconds": 7.1}, {"solo": null, "cor": null, "seconds": 11.79}, {"solo": "Vrăjitoarele", "cor": "Vrăjitoarele", "seconds": 6.72}, {"solo": "Vrăjitoarele", "cor": "Vrăjitoarele", "seconds": 8.07}, {"solo": null, "cor": null, "seconds": 5.2}]};
const SAMPLE32 = {"name": "Nu am chef azi", "prepSeconds": 37.94, "defaultLineSeconds": 3.5, "audio": "VAMA_CHEF_AUDIO", "voiceAudio": "VAMA_CHEF_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Nu am chef azi, nu am chef azi,", "cor": null, "seconds": 4.49}, {"solo": "N-am chef de nimic.", "cor": null, "seconds": 6.29}, {"solo": "Nu am chef azi, nu am chef azi", "cor": null, "seconds": 2.74}, {"solo": "De vodcă sau de gin,", "cor": null, "seconds": 4.5}, {"solo": "Tequila, rom sau vin", "cor": null, "seconds": 3.6}, {"solo": "Țigări, nu mai vorbesc", "cor": null, "seconds": 2.69}, {"solo": "Iar pe tine, pe tine,", "cor": null, "seconds": 0.98}, {"solo": "Pe tine te urăsc.", "cor": null, "seconds": 4.48}, {"solo": "Nu te vreau azi.", "cor": null, "seconds": 2.73}, {"solo": "Nu mă vrei azi, nu mă vrei azi...", "cor": null, "seconds": 4.48}, {"solo": "Îmi spuse ea râzând", "cor": null, "seconds": 6.34}, {"solo": "Nu mă vrei azi, nu mă vrei azi...", "cor": null, "seconds": 4.52}, {"solo": "S-a ridicat ușor, avea un umăr gol", "cor": null, "seconds": 6.37}, {"solo": "Și zâmbetul amar,", "cor": null, "seconds": 3.59}, {"solo": "Băiete, ești prost, iar eu nu sunt o curvă", "cor": null, "seconds": 1.78}, {"solo": "Pe-un trotuar!", "cor": null, "seconds": 3.61}, {"solo": "Nu mă vrei azi? Nu te vreau azi!", "cor": "Nu mă vrei azi? Nu te vreau azi!", "seconds": 7.2}, {"solo": "Nimic mai ușor", "cor": "Nimic mai ușor", "seconds": 5.42}, {"solo": "Nu mă vrei azi! Nu te vreau azi!", "cor": "Nu mă vrei azi! Nu te vreau azi!", "seconds": 5.5}, {"solo": "Eu voi pleca-n curând,", "cor": null, "seconds": 3.56}, {"solo": "Rămâi cu mine-n gând.", "cor": null, "seconds": 4.53}, {"solo": "E lapte-n frigider, iar banii, ciorapii și", "cor": null, "seconds": 3.6}, {"solo": "Șapca ta sunt pe calorifer.", "cor": null, "seconds": 2.7}, {"solo": null, "cor": "Te-am iubit, măăăă!", "seconds": 8.12}, {"solo": null, "cor": "Te iubeam! Fraiere!", "seconds": 7.74}, {"solo": null, "cor": "Te-am iubit, măăăă!", "seconds": 5.0}, {"solo": null, "cor": "Te iubeam! Fraiere!", "seconds": 4.0}, {"solo": null, "cor": null, "seconds": 18.45}, {"solo": "„Ne vedem joi, ne vedem joi\",", "cor": null, "seconds": 4.67}, {"solo": "Am urlat după ea.", "cor": null, "seconds": 6.1}, {"solo": "Vreau să vii joi, vreau să vii joi", "cor": null, "seconds": 5.42}, {"solo": "Alerg desculț pe hol,", "cor": null, "seconds": 1.83}, {"solo": "Dar holul este gol", "cor": null, "seconds": 3.58}, {"solo": "Un păhărel de vin, mă uit: cine e?", "cor": null, "seconds": 1.79}, {"solo": "Vecinul meu Dan de la mezanin.", "cor": null, "seconds": 9.98}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 2.71}, {"solo": "Și viața s-a schimbat.", "cor": "Și viața s-a schimbat.", "seconds": 3.63}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 0.89}, {"solo": "Mi-am luat și eu nevastă", "cor": null, "seconds": 1.8}, {"solo": "Urâtă și cam proastă,", "cor": null, "seconds": 1.81}, {"solo": "Am doi copii cu ea", "cor": null, "seconds": 1.79}, {"solo": "Și îi feresc cât pot de mult", "cor": null, "seconds": 0.93}, {"solo": "De soacra mea.", "cor": null, "seconds": 5.4}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 1.85}, {"solo": "Și viața s-a schimbat.", "cor": "Și viața s-a schimbat.", "seconds": 0.89}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 2.98}, {"solo": null, "cor": null, "seconds": 9.6}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 3.2}, {"solo": "Și viața s-a schimbat.", "cor": "Și viața s-a schimbat.", "seconds": 2.7}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 4.2}, {"solo": "Au trecut ani, au trecut ani", "cor": "Au trecut ani, au trecut ani", "seconds": 6.23}, {"solo": "Mă duc mereu pe hol, dar holul este gol", "cor": null, "seconds": 4.5}, {"solo": "Nu-i lapte-n frigider, iar banii, ciorapii", "cor": null, "seconds": 4.49}, {"solo": "Și șapca nu-s pe calorifer.", "cor": null, "seconds": 4.08}, {"solo": "Au trecut ani, nu-s pe calorifer,", "cor": "Au trecut ani, nu-s pe calorifer,", "seconds": 6.77}, {"solo": "Au trecut ani, am fost un fraier,", "cor": "Au trecut ani, am fost un fraier,", "seconds": 6.39}, {"solo": "Un mare, mare fraier...", "cor": "Un mare, mare fraier...", "seconds": 3.34}, {"solo": null, "cor": "Au trecut ani, nu-s pe calorifer,", "seconds": 4.0}, {"solo": null, "cor": "Am fost un mare, mare fraier", "seconds": 3.5}, {"solo": null, "cor": "Au trecut ani, nu-s pe calorifer,", "seconds": 4.0}, {"solo": null, "cor": "Am fost un mare, mare fraier...", "seconds": 4.0}, {"solo": null, "cor": null, "seconds": 16.07}]};
const SAMPLE33 = {"name": "Nunta", "prepSeconds": 21.48, "defaultLineSeconds": 2.6, "audio": "PHOENIX_NUNTA_AUDIO", "voiceAudio": "PHOENIX_NUNTA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Bine-i mirelui", "cor": null, "seconds": 2.32}, {"solo": "Că nu-i nime-n lume ca mireasa lui", "cor": null, "seconds": 2.92}, {"solo": "Uită-te la ea", "cor": null, "seconds": 2.24}, {"solo": "Ruptă e din cer și mândră ca o stea", "cor": null, "seconds": 2.76}, {"solo": "Măi, ce-om mai juca", "cor": null, "seconds": 2.44}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.6}, {"solo": "Și ce-om mai cânta", "cor": null, "seconds": 2.52}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.84}, {"solo": "Ce-om mai rupe la opinci", "cor": "Ce-om mai rupe la opinci", "seconds": 4.88}, {"solo": "Și-om face gropi adânci", "cor": "Și-om face gropi adânci", "seconds": 5.24}, {"solo": "Dară nu ne vom opri", "cor": "Dară nu ne vom opri", "seconds": 5.2}, {"solo": "Până în zori de zi", "cor": "Până în zori de zi", "seconds": 5.36}, {"solo": null, "cor": "Hei!", "seconds": 2.42}, {"solo": "Nașii mirelui", "cor": null, "seconds": 2.3}, {"solo": "Le duc fraga, grâna câmpului, la, la", "cor": null, "seconds": 2.8}, {"solo": "Iară nașii ei", "cor": null, "seconds": 2.32}, {"solo": "Roua norilor și florile de tei", "cor": null, "seconds": 2.8}, {"solo": "Măi, ce-om mai juca", "cor": null, "seconds": 2.44}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.8}, {"solo": "Și ce-om mai cânta", "cor": null, "seconds": 2.4}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.96}, {"solo": "Ce-om mai rupe la opinci", "cor": "Ce-om mai rupe la opinci", "seconds": 4.8}, {"solo": "Și-om face gropi adânci", "cor": "Și-om face gropi adânci", "seconds": 5.28}, {"solo": "Dară nu ne vom opri", "cor": "Dară nu ne vom opri", "seconds": 5.2}, {"solo": "Până în zori de zi", "cor": "Până în zori de zi", "seconds": 5.36}, {"solo": null, "cor": "Hei!", "seconds": 2.52}, {"solo": null, "cor": null, "seconds": 5.72}, {"solo": null, "cor": "Hei, hei, hei!", "seconds": 5.28}, {"solo": null, "cor": null, "seconds": 15.12}, {"solo": null, "cor": "Hei, hei, hei!", "seconds": 5.28}, {"solo": null, "cor": null, "seconds": 29.6}, {"solo": "Bine-i mirelui", "cor": null, "seconds": 2.28}, {"solo": "Că nu-i nime-n lume ca mireasa lui", "cor": null, "seconds": 2.92}, {"solo": "Uită-te la ea", "cor": null, "seconds": 2.24}, {"solo": "Ruptă e din cer și mândră ca o stea", "cor": null, "seconds": 2.76}, {"solo": "Măi, ce-om mai juca", "cor": null, "seconds": 2.48}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.6}, {"solo": "Și ce-om mai cânta", "cor": null, "seconds": 2.52}, {"solo": null, "cor": "Lai-la-lai, la-la-lai", "seconds": 2.64}, {"solo": "Ce-om mai rupe la opinci", "cor": "Ce-om mai rupe la opinci", "seconds": 5.08}, {"solo": "Și-om face gropi adânci", "cor": "Și-om face gropi adânci", "seconds": 5.32}, {"solo": "Dară nu ne vom opri", "cor": "Dară nu ne vom opri", "seconds": 5.08}, {"solo": "Până în zori de zi", "cor": "Până în zori de zi", "seconds": 5.12}, {"solo": null, "cor": "Hei!", "seconds": 2.52}, {"solo": null, "cor": null, "seconds": 16.44}]};
const SAMPLE34 = {"name": "Fata din vis", "prepSeconds": 34.85, "defaultLineSeconds": 4.0, "audio": "COMPACT_FATA_AUDIO", "voiceAudio": "COMPACT_FATA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Îmi amintesc de tine", "cor": null, "seconds": 3.91}, {"solo": "stăteai în fața mea,", "cor": null, "seconds": 3.42}, {"solo": "A fost de-ajuns o privire ce n-o pot, n-o pot uita.", "cor": null, "seconds": 7.18}, {"solo": "Cu brațele-amândouă, încerc să te regăsesc,", "cor": null, "seconds": 8.96}, {"solo": "Să fim din nou împreună,", "cor": null, "seconds": 2.59}, {"solo": "e tot ce pot să îmi doresc.", "cor": null, "seconds": 4.22}, {"solo": null, "cor": null, "seconds": 16.11}, {"solo": "Cu gândul preț de o clipă", "cor": null, "seconds": 4.11}, {"solo": "să te-nțeleg aș fi vrut,", "cor": null, "seconds": 3.88}, {"solo": "Aș fi rămas cu tine,", "cor": null, "seconds": 2.38}, {"solo": "că am să te pierd nu am crezut.", "cor": null, "seconds": 5.29}, {"solo": "Afară numai vântul,", "cor": null, "seconds": 3.81}, {"solo": "gonind prin noapte spunea,", "cor": null, "seconds": 4.2}, {"solo": "Să las în urmă timpul, ce mult prea,", "cor": null, "seconds": 3.93}, {"solo": "prea iute alerga.", "cor": null, "seconds": 3.59}, {"solo": "Pornesc la drum prin noapte,", "cor": "Pornesc la drum prin noapte,", "seconds": 4.06}, {"solo": "în noaptea-n care ți-am zis,", "cor": "în noaptea-n care ți-am zis,", "seconds": 4.36}, {"solo": "Că numai tu dintre toate,", "cor": "Că numai tu dintre toate,", "seconds": 1.86}, {"solo": "doar tu ești fata din vis.", "cor": "doar tu ești fata din vis.", "seconds": 3.6}, {"solo": "Pornesc la drum prin noapte,", "cor": "Pornesc la drum prin noapte,", "seconds": 5.39}, {"solo": "în noaptea-n care ți-am zis,", "cor": "în noaptea-n care ți-am zis,", "seconds": 4.0}, {"solo": "Că numai tu dintre toate,", "cor": "Că numai tu dintre toate,", "seconds": 2.49}, {"solo": "doar tu ești fata din vis.", "cor": "doar tu ești fata din vis.", "seconds": 4.1}, {"solo": null, "cor": null, "seconds": 16.71}, {"solo": "Privesc la trenul care trecea nepăsător,", "cor": null, "seconds": 7.62}, {"solo": "Căldura șoaptei tale", "cor": null, "seconds": 2.48}, {"solo": "ce-avea să piară până-n zori.", "cor": null, "seconds": 5.38}, {"solo": "Afară numai vântul", "cor": null, "seconds": 3.72}, {"solo": "gonind prin noapte spunea,", "cor": null, "seconds": 3.9}, {"solo": "Să las în urmă timpul, ce mult prea,", "cor": null, "seconds": 4.38}, {"solo": "prea iute alerga.", "cor": null, "seconds": 3.34}, {"solo": "Dacă vrei,", "cor": "(dacă vrei)", "seconds": 1.88}, {"solo": "Voi fi cu tine", "cor": "Voi fi cu tine", "seconds": 5.86}, {"solo": "Dacă vrei,", "cor": "(dacă vrei)", "seconds": 2.73}, {"solo": "Voi sta lângă tine.", "cor": "Voi sta lângă tine.", "seconds": 2.49}, {"solo": null, "cor": null, "seconds": 59.81}]};
const SAMPLE35 = {"name": "Să nu-mi iei niciodată dragostea", "prepSeconds": 22.43, "defaultLineSeconds": 3.75, "audio": "HOLOGRAF_DRAGOSTEA_AUDIO", "voiceAudio": "HOLOGRAF_DRAGOSTEA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Poți să-mi iei tot ce-am mai scump pe lume", "cor": null, "seconds": 3.38}, {"solo": "Poți să-mi iei zilele, nopțile sau anii de vrei", "cor": null, "seconds": 3.75}, {"solo": "Să mă lași singur într-un loc anume", "cor": null, "seconds": 3.74}, {"solo": "De unde să nu pot vreodată să mă întorc la ai mei", "cor": null, "seconds": 3.58}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 7.51}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 8.05}, {"solo": "Poți să mă faci una cu pământul", "cor": null, "seconds": 3.16}, {"solo": "Să mă calci în picioare de-o mie de ori", "cor": null, "seconds": 3.62}, {"solo": "Să mă sfâșii cu dinții și-apoi să chemi vântul", "cor": null, "seconds": 3.77}, {"solo": "Să-mi împrăștie trupul într-o mie de zări", "cor": null, "seconds": 3.42}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 7.32}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 6.47}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.43}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.23}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 2.65}, {"solo": "Și zilele vor fi din nou așa cum au mai fost", "cor": "Și zilele vor fi din nou așa cum au mai fost", "seconds": 5.42}, {"solo": "De dorul tău, da, da, de dorul tău", "cor": "De dorul tău, da, da, de dorul tău", "seconds": 9.17}, {"solo": null, "cor": null, "seconds": 6.22}, {"solo": "Poți să mă torni într-un pahar cu apă", "cor": null, "seconds": 2.94}, {"solo": "Sau să mă uiți pe fundul mării printre peștii răpitori", "cor": null, "seconds": 3.67}, {"solo": "Să mă lași să plutesc pe un val în Marea Moartă", "cor": null, "seconds": 4.04}, {"solo": "Sau din cer cu ploaia, încet să mă cobor", "cor": null, "seconds": 3.43}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 7.4}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 6.46}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.33}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.3}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 2.67}, {"solo": "Și zilele vor fi din nou așa cum au mai fost", "cor": "Și zilele vor fi din nou așa cum au mai fost", "seconds": 5.04}, {"solo": null, "cor": null, "seconds": 44.45}, {"solo": "Poți să-mi iei tot ce-am mai scump pe lume", "cor": null, "seconds": 3.0}, {"solo": "Poți să-mi iei zilele, nopțile sau anii de vrei", "cor": null, "seconds": 3.7}, {"solo": "Poți să mă lași singur într-un loc anume", "cor": null, "seconds": 3.5}, {"solo": "De unde să nu pot vreodată să mă întorc la ai mei", "cor": null, "seconds": 3.84}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 7.65}, {"solo": "Dar să nu-mi iei niciodată dragostea", "cor": "Dar să nu-mi iei niciodată dragostea", "seconds": 6.38}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.45}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 7.16}, {"solo": "Fiindcă atunci am să mor de dorul tău", "cor": "Fiindcă atunci am să mor de dorul tău", "seconds": 2.69}, {"solo": "Și zilele vor fi din nou așa cum au mai fost", "cor": "Și zilele vor fi din nou așa cum au mai fost", "seconds": 7.03}, {"solo": "De dorul tău, da, da, de dorul tău", "cor": "De dorul tău, da, da, de dorul tău", "seconds": 10.21}, {"solo": null, "cor": null, "seconds": 25.1}]};
const SAMPLE36 = {"name": "Povestea noastră", "prepSeconds": 18.5, "defaultLineSeconds": 3.9, "audio": "POVESTEA_NOASTRA_AUDIO", "voiceAudio": "POVESTEA_NOASTRA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Pentru noi doi", "cor": null, "seconds": 3.8}, {"solo": "s-a arătat", "cor": null, "seconds": 3.6}, {"solo": "o stea de pe cer,", "cor": null, "seconds": 4.1}, {"solo": "dar a plecat.", "cor": null, "seconds": 3.8}, {"solo": "O caut din nou", "cor": null, "seconds": 3.9}, {"solo": "în noapte târziu,", "cor": null, "seconds": 3.8}, {"solo": "aproape de stele", "cor": null, "seconds": 4.1}, {"solo": "aș vrea să fiu...", "cor": null, "seconds": 5.1}, {"solo": "Nu vom afla vreodată", "cor": "Nu vom afla vreodată", "seconds": 3.3}, {"solo": "ce oare ne-a legat,", "cor": "ce oare ne-a legat,", "seconds": 4.5}, {"solo": "când s-a sfârșit deodată,", "cor": "când s-a sfârșit deodată,", "seconds": 3.2}, {"solo": "când oare am uitat...", "cor": "când oare am uitat...", "seconds": 4.6}, {"solo": "A rămas din noi povestea", "cor": "A rămas din noi povestea", "seconds": 3.4}, {"solo": "noastră, doar atât...", "cor": "noastră, doar atât...", "seconds": 4.3}, {"solo": "E cineva să poată", "cor": "E cineva să poată", "seconds": 3.1}, {"solo": "să creadă în trecut?", "cor": "să creadă în trecut?", "seconds": 3.3}, {"solo": "Singur acum,", "cor": null, "seconds": 3.7}, {"solo": "aici sunt doar eu,", "cor": null, "seconds": 3.9}, {"solo": "în locul tău, nimeni...", "cor": null, "seconds": 3.8}, {"solo": "sunt singur mereu.", "cor": null, "seconds": 3.9}, {"solo": "Te caut din nou", "cor": null, "seconds": 3.9}, {"solo": "în noapte târziu,", "cor": null, "seconds": 3.9}, {"solo": "aproape de tine", "cor": null, "seconds": 4.0}, {"solo": "aș vrea să fiu...", "cor": null, "seconds": 5.1}, {"solo": "Nu vom afla vreodată", "cor": "Nu vom afla vreodată", "seconds": 3.3}, {"solo": "ce oare ne-a legat,", "cor": "ce oare ne-a legat,", "seconds": 4.5}, {"solo": "când s-a sfârșit deodată,", "cor": "când s-a sfârșit deodată,", "seconds": 3.3}, {"solo": "când oare am uitat...", "cor": "când oare am uitat...", "seconds": 4.5}, {"solo": "A rămas din noi povestea", "cor": "A rămas din noi povestea", "seconds": 3.4}, {"solo": "noastră, doar atât...", "cor": "noastră, doar atât...", "seconds": 4.3}, {"solo": "E cineva să poată", "cor": "E cineva să poată", "seconds": 3.2}, {"solo": "să creadă în trecut?", "cor": "să creadă în trecut?", "seconds": 4.5}, {"solo": "Nu vom afla vreodată", "cor": "Nu vom afla vreodată", "seconds": 3.2}, {"solo": "ce oare ne-a legat,", "cor": "ce oare ne-a legat,", "seconds": 4.6}, {"solo": "când s-a sfârșit deodată,", "cor": "când s-a sfârșit deodată,", "seconds": 3.2}, {"solo": "când oare am uitat...", "cor": "când oare am uitat...", "seconds": 4.5}, {"solo": "A rămas din noi povestea", "cor": "A rămas din noi povestea", "seconds": 3.5}, {"solo": "noastră, doar atât...", "cor": "noastră, doar atât...", "seconds": 4.2}, {"solo": "E cineva să poată", "cor": "E cineva să poată", "seconds": 3.2}, {"solo": "să creadă în trecut?", "cor": "să creadă în trecut?", "seconds": 4.0}, {"solo": null, "cor": null, "seconds": 16.26}, {"solo": null, "cor": null, "seconds": 16.26}]};
const SAMPLE37 = {"name": "20", "prepSeconds": 27.17, "defaultLineSeconds": 3.3, "audio": "VOLTAJ_20_AUDIO", "voiceAudio": "VOLTAJ_20_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.24}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.07}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.87}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.06}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.52}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.18}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.46}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.33}, {"solo": null, "cor": null, "seconds": 6.19}, {"solo": "Pentru cei care cred", "cor": null, "seconds": 1.6}, {"solo": "Că viața e făcută doar să numeri", "cor": null, "seconds": 2.7}, {"solo": "Numeri banii și cum trec anii", "cor": null, "seconds": 2.93}, {"solo": "Vă spun acum, trăiți acum", "cor": null, "seconds": 2.71}, {"solo": "Viața e frumoasă, oricum", "cor": null, "seconds": 1.35}, {"solo": "Oricum e ea, ușoară, grea", "cor": null, "seconds": 2.67}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.29}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.47}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.28}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.13}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.56}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.17}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.17}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.33}, {"solo": null, "cor": null, "seconds": 6.36}, {"solo": "Pentru cei care cred", "cor": null, "seconds": 1.91}, {"solo": "Că-n viață nu mai e nici o plăcere", "cor": null, "seconds": 2.67}, {"solo": "Mai ia o bere și înc-o bere", "cor": null, "seconds": 2.98}, {"solo": "Iubește-o acum sau uit-o acum", "cor": null, "seconds": 2.58}, {"solo": "Viața e frumoasă, oricum", "cor": null, "seconds": 1.59}, {"solo": "Oricum e ea, ușoară, grea", "cor": null, "seconds": 2.37}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.34}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.45}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.28}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.28}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.32}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.46}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.24}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.33}, {"solo": null, "cor": null, "seconds": 13.71}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.03}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.51}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.15}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.34}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 3.5}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.18}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.85}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.56}, {"solo": "Tânăr vreau mereu să fiu", "cor": "Tânăr vreau mereu să fiu", "seconds": 2.95}, {"solo": "Să trăiesc așa cum știu", "cor": "Să trăiesc așa cum știu", "seconds": 3.13}, {"solo": "Ca la 20 de ani", "cor": "Ca la 20 de ani", "seconds": 3.82}, {"solo": "Fără griji și fără bani", "cor": "Fără griji și fără bani", "seconds": 3.3}, {"solo": null, "cor": null, "seconds": 3.76}]};
const SAMPLE38 = {"name": "Oare știi", "prepSeconds": 1.0, "defaultLineSeconds": 3.5, "audio": "OARE_STII_AUDIO", "voiceAudio": "OARE_STII_VOICE_AUDIO", "tracks": [{"id": "grup-1", "name": "GRUP 1", "color": "#38b6ff"}, {"id": "grup-2", "name": "GRUP 2", "color": "#ffb84d"}, {"id": "cor", "name": "COR", "color": "#ff6eaf"}], "rows": [{"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": null, "seconds": 7.0}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta", "seconds": 3.3}, {"grup-1": "Cum aș putea să știu ce vrei, vrei", "grup-2": null, "cor": null, "seconds": 2.6}, {"grup-1": null, "grup-2": "Să știu ce vrei tu", "cor": null, "seconds": 1.0}, {"grup-1": "Oare ai vrea să fii cu mine", "grup-2": null, "cor": null, "seconds": 1.4}, {"grup-1": null, "grup-2": "Nimeni n-ar putea să te iubească așa", "cor": null, "seconds": 2.2}, {"grup-1": null, "grup-2": "Cum aș putea să știu ce vrei, vrei", "cor": null, "seconds": 2.5}, {"grup-1": "Să știu ce vrei tu", "grup-2": null, "cor": null, "seconds": 1.0}, {"grup-1": null, "grup-2": "Cât aș vrea să fii cu mine", "cor": null, "seconds": 1.3}, {"grup-1": null, "grup-2": null, "cor": "Știi, oare știi", "seconds": 2.7}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.8}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta (te iubesc cum nimeni)", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.1}, {"grup-1": "La fel ca-n liceu, mi se întâmplă mereu", "grup-2": null, "cor": null, "seconds": 3.2}, {"grup-1": null, "grup-2": "Să mă îndrăgostesc de ea", "cor": null, "seconds": 3.8}, {"grup-1": "Dar ea nu mă vede, nimeni nu crede", "grup-2": null, "cor": null, "seconds": 4.2}, {"grup-1": null, "grup-2": "C-aș putea să fiu cu ea", "cor": null, "seconds": 2.8}, {"grup-1": "De-aș vrea să văd cer senin", "grup-2": null, "cor": null, "seconds": 3.7}, {"grup-1": null, "grup-2": "Ți-aș întâlni privirea", "cor": null, "seconds": 3.5}, {"grup-1": "De-aș vrea soarele să mă încălzească", "grup-2": null, "cor": null, "seconds": 3.8}, {"grup-1": null, "grup-2": "Tu mi-ai zâmbi și de-ajuns mi-ar fi", "cor": null, "seconds": 3.0}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine", "seconds": 1.1}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.7}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta (te iubesc cum nimeni)", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.1}, {"grup-1": null, "grup-2": "La fel ca și ieri, mi-adun puteri", "cor": null, "seconds": 3.2}, {"grup-1": "Și curaj să-ți spun ce simt", "grup-2": null, "cor": null, "seconds": 3.9}, {"grup-1": null, "grup-2": "Dar ea nu mă vede, nimeni nu crede", "cor": null, "seconds": 4.0}, {"grup-1": "C-aș putea să fiu cu ea", "grup-2": null, "cor": null, "seconds": 3.0}, {"grup-1": null, "grup-2": "De-aș vrea să văd cer senin", "cor": null, "seconds": 3.6}, {"grup-1": "Ți-aș întâlni privirea", "grup-2": null, "cor": null, "seconds": 3.5}, {"grup-1": null, "grup-2": "De-aș vrea soarele să mă încălzească", "cor": null, "seconds": 3.9}, {"grup-1": "Tu mi-ai zâmbi și de-ajuns mi-ar fi", "grup-2": null, "cor": null, "seconds": 2.9}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine", "seconds": 1.2}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.3}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.8}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta (te iubesc cum nimeni)", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 4.0}, {"grup-1": null, "grup-2": null, "cor": null, "seconds": 24.2}, {"grup-1": null, "grup-2": "Cum aș putea să știu ce vrei, vrei", "cor": null, "seconds": 2.5}, {"grup-1": "Să știu ce vrei tu", "grup-2": null, "cor": null, "seconds": 1.1}, {"grup-1": null, "grup-2": "Oare ai vrea să fii cu mine", "cor": null, "seconds": 1.3}, {"grup-1": "Nimeni n-ar putea să te iubească așa", "grup-2": null, "cor": null, "seconds": 2.2}, {"grup-1": "Cum aș putea să știu ce vrei, vrei", "grup-2": null, "cor": null, "seconds": 2.4}, {"grup-1": null, "grup-2": "Să știu ce vrei tu", "cor": null, "seconds": 1.1}, {"grup-1": "Cât aș vrea să fii cu mine", "grup-2": null, "cor": null, "seconds": 1.3}, {"grup-1": null, "grup-2": null, "cor": "Știi, oare știi", "seconds": 1.6}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt în preajma ta", "seconds": 7.0}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, cum nimeni n-ar putea (oare știi ce bine)", "seconds": 8.4}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.5}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.8}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine mă simt lângă tine", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Vreau să fiu mereu în preajma ta (te iubesc cum nimeni)", "seconds": 3.6}, {"grup-1": null, "grup-2": null, "cor": "Te iubesc cum nimeni, nimeni n-ar putea", "seconds": 3.4}, {"grup-1": null, "grup-2": null, "cor": "Aș vrea să fiu mereu în inima ta (oare știi ce bine)", "seconds": 3.7}, {"grup-1": null, "grup-2": null, "cor": "Oare știi ce bine", "seconds": 5.62}]};
const SAMPLE39 = {"name": "Jokero", "prepSeconds": 15.25, "defaultLineSeconds": 3.6, "audio": "JOKERO_AUDIO", "voiceAudio": "JOKERO_VOICE_AUDIO", "tracks": [{"id": "grup1", "name": "GRUP 1", "color": "#50afff"}, {"id": "grup2", "name": "GRUP 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 3.09}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.85}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 3.45}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 5.77}, {"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 3.68}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.56}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 3.57}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 3.6}, {"grup1": "Softly she whispers a slow melody", "grup2": null, "cor": null, "seconds": 3.62}, {"grup1": "A moment ago she was dancing with me", "grup2": null, "cor": null, "seconds": 3.94}, {"grup1": "All I want is a kiss or two, ooh!", "grup2": null, "cor": null, "seconds": 3.66}, {"grup1": "Baby don't go, I'm in love with you", "grup2": null, "cor": null, "seconds": 3.74}, {"grup1": null, "grup2": "Lady, I'm falling, so please don't go", "cor": null, "seconds": 3.57}, {"grup1": null, "grup2": "My heart is in pain 'cause I love you so", "cor": null, "seconds": 4.19}, {"grup1": null, "grup2": "All I need is a night with you, ooh!", "cor": null, "seconds": 3.55}, {"grup1": null, "grup2": "Baby don't go, I'm in love with you", "cor": null, "seconds": 3.4}, {"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 4.06}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.59}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 3.27}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 3.92}, {"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 3.93}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.39}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 4.0}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 4.92}, {"grup1": null, "grup2": null, "cor": null, "seconds": 2.03}, {"grup1": "Softly she whispers a slow melody", "grup2": null, "cor": null, "seconds": 3.96}, {"grup1": "A moment ago she was dancing with me", "grup2": null, "cor": null, "seconds": 3.64}, {"grup1": "All I want is a kiss or two, ooh!", "grup2": null, "cor": null, "seconds": 3.89}, {"grup1": "Baby don't go, I'm in love with you", "grup2": null, "cor": null, "seconds": 3.47}, {"grup1": null, "grup2": "Lady, I'm falling, so please don't go", "cor": null, "seconds": 3.52}, {"grup1": null, "grup2": "My heart is in pain 'cause I love you so", "cor": null, "seconds": 4.39}, {"grup1": null, "grup2": "All I need is a night with you, ooh!", "cor": null, "seconds": 3.25}, {"grup1": null, "grup2": "Baby don't go, I'm in love with you", "cor": null, "seconds": 3.7}, {"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 3.45}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.69}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 3.98}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 3.72}, {"grup1": "No me digas esto a mí", "grup2": null, "cor": null, "seconds": 3.45}, {"grup1": null, "grup2": "No me digas esto a mí", "cor": null, "seconds": 3.76}, {"grup1": "Ay sentir, sentir tu voz", "grup2": null, "cor": null, "seconds": 3.91}, {"grup1": null, "grup2": "Ay sentir, sentir tu voz", "cor": null, "seconds": 3.58}, {"grup1": "No me digas esto a mí", "grup2": "No me digas esto a mí", "cor": "No me digas esto a mí", "seconds": 3.69}, {"grup1": "No me digas esto a mí", "grup2": "No me digas esto a mí", "cor": "No me digas esto a mí", "seconds": 3.48}, {"grup1": "Ay sentir, sentir tu voz", "grup2": "Ay sentir, sentir tu voz", "cor": "Ay sentir, sentir tu voz", "seconds": 4.01}, {"grup1": "Ay sentir, sentir tu voz", "grup2": "Ay sentir, sentir tu voz", "cor": "Ay sentir, sentir tu voz", "seconds": 3.66}, {"grup1": "No me digas esto a mí", "grup2": "No me digas esto a mí", "cor": "No me digas esto a mí", "seconds": 3.98}, {"grup1": "No me digas esto a mí", "grup2": "No me digas esto a mí", "cor": "No me digas esto a mí", "seconds": 3.26}, {"grup1": "Ay sentir, sentir tu voz", "grup2": "Ay sentir, sentir tu voz", "cor": "Ay sentir, sentir tu voz", "seconds": 3.85}, {"grup1": "Ay sentir, sentir tu voz", "grup2": "Ay sentir, sentir tu voz", "cor": "Ay sentir, sentir tu voz", "seconds": 3.34}, {"grup1": "Yo quiero un momento contigo, yo quiero", "grup2": "Yo quiero un momento contigo, yo quiero", "cor": "Yo quiero un momento contigo, yo quiero", "seconds": 7.45}, {"grup1": "Yo quiero un momento contigo, yo quiero", "grup2": "Yo quiero un momento contigo, yo quiero", "cor": "Yo quiero un momento contigo, yo quiero", "seconds": 7.34}, {"grup1": "Yo quiero un momento contigo, yo quiero", "grup2": "Yo quiero un momento contigo, yo quiero", "cor": "Yo quiero un momento contigo, yo quiero", "seconds": 7.44}, {"grup1": "Yo quiero un momento contigo, yo quiero", "grup2": "Yo quiero un momento contigo, yo quiero", "cor": "Yo quiero un momento contigo, yo quiero", "seconds": 6.55}, {"grup1": null, "grup2": null, "cor": null, "seconds": 16.22}]};
const SAMPLE40 = {"name": "Love Me", "prepSeconds": 17.79, "defaultLineSeconds": 7.6, "audio": "LOVE_ME_AUDIO", "voiceAudio": "LOVE_ME_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Love me, 'cause inside I'm slowly dying", "cor": null, "seconds": 7.75}, {"solo": "Call me, don't you know that my heart is crying?", "cor": null, "seconds": 7.75}, {"solo": "Look into my eyes, you will find sadness and loneliness", "cor": null, "seconds": 7.5}, {"solo": "Just look inside my soul, I'm feeling so empty, empty", "cor": null, "seconds": 7.25}, {"solo": null, "cor": null, "seconds": 16.0}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 7.75}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 7.5}, {"solo": "Love me, 'cause inside I'm slowly dying", "cor": null, "seconds": 7.75}, {"solo": "Call me, don't you know that my heart is crying?", "cor": null, "seconds": 7.5}, {"solo": "Love me, 'cause inside I'm slowly dying", "cor": null, "seconds": 7.75}, {"solo": "Call me, don't you know that my heart is crying?", "cor": null, "seconds": 7.5}, {"solo": "Look into my eyes, you will find sadness and loneliness", "cor": null, "seconds": 7.75}, {"solo": "Just look inside my soul, I'm feeling so empty, empty", "cor": null, "seconds": 7.85}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 7.05}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 8.15}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 7.15}, {"solo": null, "cor": "Anyone else feel worthless?", "seconds": 8.3}, {"solo": null, "cor": null, "seconds": 25.55}, {"solo": null, "cor": null, "seconds": 25.51}]};
const SAMPLE41 = {"name": "Am o căsuță mică", "prepSeconds": 0.68, "defaultLineSeconds": 2.8, "audio": "AM_O_CASUTA_MICA_AUDIO", "voiceAudio": "AM_O_CASUTA_MICA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": null, "copii2": null, "cor": "Trei, doi, unu", "seconds": 3.04}, {"copii1": null, "copii2": null, "cor": "Să vină muzica!", "seconds": 4.4}, {"copii1": null, "copii2": null, "cor": null, "seconds": 8.48}, {"copii1": "Am o căsuță mică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 4.64}, {"copii1": null, "copii2": "Și fumul se ridică, așa, așa, așa", "cor": null, "seconds": 4.84}, {"copii1": "Eu bat la ușă, așa, așa, așa", "copii2": null, "cor": null, "seconds": 4.76}, {"copii1": null, "copii2": "Și-mi lustruiesc pantofii, așa, așa, așa", "cor": null, "seconds": 5.0}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 3.68}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 4.6}, {"copii1": null, "copii2": "Am o căsuță mică, așa, așa, așa", "cor": null, "seconds": 3.72}, {"copii1": "Și fumul se ridică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 3.88}, {"copii1": null, "copii2": "Eu bat la ușă, așa, așa, așa", "cor": null, "seconds": 3.64}, {"copii1": "Și-mi lustruiesc pantofii, așa, așa, așa", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 2.88}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 3.68}, {"copii1": "Am o căsuță mică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": "Și fumul se ridică, așa, așa, așa", "cor": null, "seconds": 3.0}, {"copii1": "Eu bat la ușă, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.92}, {"copii1": null, "copii2": "Și-mi lustruiesc pantofii, așa, așa, așa", "cor": null, "seconds": 3.4}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 2.2}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 3.0}, {"copii1": null, "copii2": "Am o căsuță mică, așa, așa, așa", "cor": null, "seconds": 2.68}, {"copii1": "Și fumul se ridică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.56}, {"copii1": null, "copii2": "Eu bat la ușă, așa, așa, așa", "cor": null, "seconds": 2.56}, {"copii1": "Și-mi lustruiesc pantofii, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.86}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 2.02}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 2.72}, {"copii1": "Am o căsuță mică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.2}, {"copii1": null, "copii2": "Și fumul se ridică, așa, așa, așa", "cor": null, "seconds": 2.2}, {"copii1": "Eu bat la ușă, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.36}, {"copii1": null, "copii2": "Și-mi lustruiesc pantofii, așa, așa, așa", "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 1.82}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 2.36}, {"copii1": null, "copii2": "Am o căsuță mică, așa, așa, așa", "cor": null, "seconds": 2.0}, {"copii1": "Și fumul se ridică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Eu bat la ușă, așa, așa, așa", "cor": null, "seconds": 2.0}, {"copii1": "Și-mi lustruiesc pantofii, așa, așa, așa", "copii2": null, "cor": null, "seconds": 2.29}, {"copii1": null, "copii2": null, "cor": "Ține pasul, accelerăm!", "seconds": 1.6}, {"copii1": null, "copii2": null, "cor": "Atențiune, accelerăm!", "seconds": 2.16}, {"copii1": "Am o căsuță mică, așa, așa, așa", "copii2": null, "cor": null, "seconds": 1.76}, {"copii1": null, "copii2": "Și fumul se ridică, așa, așa, așa", "cor": null, "seconds": 1.88}, {"copii1": "Eu bat la ușă, așa, așa, așa", "copii2": null, "cor": null, "seconds": 1.84}, {"copii1": null, "copii2": "Și nu-mi trebuie pantofi, așa, așa, așa", "cor": null, "seconds": 1.92}, {"copii1": null, "copii2": null, "cor": "Am o căsuță mică, așa, așa, așa", "seconds": 1.72}, {"copii1": null, "copii2": null, "cor": "Și fumul se ridică, așa, așa, așa", "seconds": 1.76}, {"copii1": null, "copii2": null, "cor": "Eu bat la ușă, așa, așa, așa", "seconds": 1.76}, {"copii1": null, "copii2": null, "cor": "Și nu-mi trebuie pantofi, așa, așa, așa", "seconds": 2.22}, {"copii1": null, "copii2": null, "cor": "Așa!", "seconds": 2.6}, {"copii1": null, "copii2": null, "cor": "Așa!", "seconds": 2.5}, {"copii1": null, "copii2": null, "cor": "Așa!", "seconds": 2.71}, {"copii1": null, "copii2": null, "cor": null, "seconds": 1.8}, {"copii1": null, "copii2": null, "cor": "Bravo, bravo, bravo!", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": null, "seconds": 5.7}]};
const SAMPLE42 = {"name": "Un elefant se legăna", "prepSeconds": 15.9, "defaultLineSeconds": 4.0, "audio": "UN_ELEFANT_SE_LEGANA_AUDIO", "voiceAudio": "UN_ELEFANT_SE_LEGANA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Un elefant se legăna", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": null, "cor": null, "seconds": 4.06}, {"copii1": "Și pentru că nu se rupea,", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "au mai chemat un elefant", "copii2": null, "cor": null, "seconds": 2.96}, {"copii1": "Doi!", "copii2": "Doi!", "cor": "Doi!", "seconds": 0.98}, {"copii1": null, "copii2": "Doi elefanți se legănau", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "pe o pânză de păianjen", "cor": null, "seconds": 3.96}, {"copii1": null, "copii2": "Și pentru că nu se rupea,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "au mai chemat un elefant", "cor": null, "seconds": 3.04}, {"copii1": "Trei!", "copii2": "Trei!", "cor": "Trei!", "seconds": 1.0}, {"copii1": "Trei elefanți se legănau", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": null, "cor": null, "seconds": 3.94}, {"copii1": "Și pentru că nu se rupea,", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "au mai chemat un elefant", "copii2": null, "cor": null, "seconds": 3.1}, {"copii1": "Patru!", "copii2": "Patru!", "cor": "Patru!", "seconds": 0.88}, {"copii1": null, "copii2": "Patru elefanți se legănau", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "pe o pânză de păianjen", "cor": null, "seconds": 4.04}, {"copii1": null, "copii2": "Și pentru că nu se rupea,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "au mai chemat un elefant", "cor": null, "seconds": 3.04}, {"copii1": "Cinci!", "copii2": "Cinci!", "cor": "Cinci!", "seconds": 1.08}, {"copii1": "Cinci elefanți se legănau", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": null, "cor": null, "seconds": 3.96}, {"copii1": "Și pentru că nu se rupea,", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "au mai chemat un elefant", "copii2": null, "cor": null, "seconds": 2.96}, {"copii1": "Șase!", "copii2": "Șase!", "cor": "Șase!", "seconds": 1.0}, {"copii1": null, "copii2": "Șase elefanți se legănau", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "pe o pânză de păianjen", "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Și pentru că nu se rupea,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "au mai chemat un elefant", "cor": null, "seconds": 3.08}, {"copii1": "Șapte!", "copii2": "Șapte!", "cor": "Șapte!", "seconds": 0.98}, {"copii1": "Șapte elefanți se legănau", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": null, "cor": null, "seconds": 4.06}, {"copii1": "Și pentru că nu se rupea,", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "au mai chemat un elefant", "copii2": null, "cor": null, "seconds": 2.96}, {"copii1": "Opt!", "copii2": "Opt!", "cor": "Opt!", "seconds": 1.0}, {"copii1": null, "copii2": "Opt elefanți se legănau", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "pe o pânză de păianjen", "cor": null, "seconds": 3.94}, {"copii1": null, "copii2": "Și pentru că nu se rupea,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "au mai chemat un elefant", "cor": null, "seconds": 3.06}, {"copii1": "Nouă!", "copii2": "Nouă!", "cor": "Nouă!", "seconds": 1.04}, {"copii1": "Nouă elefanți se legănau", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "Și pentru că nu se rupea,", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "au mai chemat un elefant", "copii2": null, "cor": null, "seconds": 2.94}, {"copii1": "Zece!", "copii2": "Zece!", "cor": "Zece!", "seconds": 1.02}, {"copii1": "Zece elefanți se legănau", "copii2": "Zece elefanți se legănau", "cor": "Zece elefanți se legănau", "seconds": 4.0}, {"copii1": "pe o pânză de păianjen", "copii2": "pe o pânză de păianjen", "cor": "pe o pânză de păianjen", "seconds": 3.96}, {"copii1": "Și pentru că pânza s-a rupt,", "copii2": "Și pentru că pânza s-a rupt,", "cor": "Și pentru că pânza s-a rupt,", "seconds": 4.0}, {"copii1": "toți elefanții au căzut!", "copii2": "toți elefanții au căzut!", "cor": "toți elefanții au căzut!", "seconds": 4.04}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.1}]};
const SAMPLE43 = {"name": "Bate vântul frunzele", "prepSeconds": 18.88, "defaultLineSeconds": 2.5, "audio": "BATE_VANTUL_FRUNZELE_AUDIO", "voiceAudio": "BATE_VANTUL_FRUNZELE_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Bate vântul frunzele,", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Se învârtesc moriștile,", "cor": null, "seconds": 2.5}, {"copii1": "Rândunica pe sus zboară,", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Iar eu trag zmeul de sfoară.", "cor": null, "seconds": 2.5}, {"copii1": "Rândunica pe sus zboară,", "copii2": "Rândunica pe sus zboară,", "cor": "Rândunica pe sus zboară,", "seconds": 2.5}, {"copii1": "Iar eu trag zmeul de sfoară.", "copii2": "Iar eu trag zmeul de sfoară.", "cor": "Iar eu trag zmeul de sfoară.", "seconds": 2.5}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Mama la plăcinte face,", "cor": null, "seconds": 2.5}, {"copii1": "Bunicuța lână toarce,", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Tata trage la rindea,", "cor": null, "seconds": 2.5}, {"copii1": "Iar eu bat din palme-așa.", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": "Tata trage la rindea,", "copii2": "Tata trage la rindea,", "cor": "Tata trage la rindea,", "seconds": 2.5}, {"copii1": "Iar eu bat din palme-așa.", "copii2": "Iar eu bat din palme-așa.", "cor": "Iar eu bat din palme-așa.", "seconds": 2.5}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": "Moșul taie lemnele,", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Eu adun surcelele,", "cor": null, "seconds": 2.5}, {"copii1": "O fetiță dă la pui,", "copii2": null, "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Iar eu în copac mă sui.", "cor": null, "seconds": 2.5}, {"copii1": "O fetiță dă la pui,", "copii2": "O fetiță dă la pui,", "cor": "O fetiță dă la pui,", "seconds": 2.5}, {"copii1": "Iar eu în copac mă sui.", "copii2": "Iar eu în copac mă sui.", "cor": "Iar eu în copac mă sui.", "seconds": 2.5}, {"copii1": null, "copii2": null, "cor": null, "seconds": 17.38}]};
const SAMPLE44 = {"name": "Vulpe, tu mi-ai furat gâsca", "prepSeconds": 8.62, "defaultLineSeconds": 2.17, "audio": "VULPE_TU_MI_AI_FURAT_GASCA_AUDIO", "voiceAudio": "VULPE_TU_MI_AI_FURAT_GASCA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Vulpe, tu mi-ai furat gâsca", "copii2": null, "cor": null, "seconds": 2.28}, {"copii1": null, "copii2": "Dă-mi-o înapoi", "cor": null, "seconds": 1.92}, {"copii1": null, "copii2": "Dă-mi-o înapoi", "cor": null, "seconds": 2.44}, {"copii1": null, "copii2": "Vulpe, tu mi-ai furat gâsca", "cor": null, "seconds": 2.16}, {"copii1": "Dă-mi-o înapoi", "copii2": null, "cor": null, "seconds": 2.12}, {"copii1": "Dă-mi-o înapoi", "copii2": null, "cor": null, "seconds": 2.24}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 4.38}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 3.78}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.98}, {"copii1": "Lele vulpe, fii cuminte", "copii2": null, "cor": null, "seconds": 2.12}, {"copii1": null, "copii2": "Nu mai tot fura", "cor": null, "seconds": 2.2}, {"copii1": null, "copii2": "Nu mai tot fura", "cor": null, "seconds": 2.2}, {"copii1": null, "copii2": "Lele vulpe, fii cuminte", "cor": null, "seconds": 2.12}, {"copii1": "Nu mai tot fura", "copii2": null, "cor": null, "seconds": 2.24}, {"copii1": "Nu mai tot fura", "copii2": null, "cor": null, "seconds": 2.12}, {"copii1": "Gâște fripte și plăcinte", "copii2": "Gâște fripte și plăcinte", "cor": "Gâște fripte și plăcinte", "seconds": 2.08}, {"copii1": "Nu-s de dumneata", "copii2": "Nu-s de dumneata", "cor": "Nu-s de dumneata", "seconds": 2.28}, {"copii1": "Gâște fripte și plăcinte", "copii2": "Gâște fripte și plăcinte", "cor": "Gâște fripte și plăcinte", "seconds": 2.1}, {"copii1": "Nu-s de dumneata", "copii2": "Nu-s de dumneata", "cor": "Nu-s de dumneata", "seconds": 1.78}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.96}, {"copii1": "Vulpe, tu mi-ai furat gâsca", "copii2": null, "cor": null, "seconds": 2.12}, {"copii1": null, "copii2": "Dă-mi-o înapoi", "cor": null, "seconds": 2.22}, {"copii1": null, "copii2": "Dă-mi-o înapoi", "cor": null, "seconds": 2.18}, {"copii1": null, "copii2": "Vulpe, tu mi-ai furat gâsca", "cor": null, "seconds": 2.1}, {"copii1": "Dă-mi-o înapoi", "copii2": null, "cor": null, "seconds": 2.22}, {"copii1": "Dă-mi-o înapoi", "copii2": null, "cor": null, "seconds": 2.2}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 4.36}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 4.34}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 4.38}, {"copii1": "Că de nu eu vin cu pușca și cu trei copoi", "copii2": "Că de nu eu vin cu pușca și cu trei copoi", "cor": "Că de nu eu vin cu pușca și cu trei copoi", "seconds": 3.68}, {"copii1": null, "copii2": null, "cor": null, "seconds": 1.08}]};
const SAMPLE45 = {"name": "Podul de piatră", "prepSeconds": 23.5, "defaultLineSeconds": 4.28, "audio": "PODUL_DE_PIATRA_AUDIO", "voiceAudio": "PODUL_DE_PIATRA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Podul de piatră s-a dărâmat,", "copii2": null, "cor": null, "seconds": 4.28}, {"copii1": null, "copii2": "A venit apa și l-a luat.", "cor": null, "seconds": 4.28}, {"copii1": "Vom face altul pe râu în jos,", "copii2": null, "cor": null, "seconds": 4.28}, {"copii1": null, "copii2": "Altul mai trainic și mai frumos.", "cor": null, "seconds": 4.28}, {"copii1": null, "copii2": null, "cor": null, "seconds": 8.56}, {"copii1": null, "copii2": "Podul de piatră s-a dărâmat,", "cor": null, "seconds": 4.28}, {"copii1": "A venit apa și l-a luat.", "copii2": null, "cor": null, "seconds": 4.28}, {"copii1": null, "copii2": "Vom face altul pe râu în jos,", "cor": null, "seconds": 4.28}, {"copii1": "Altul mai trainic și mai frumos.", "copii2": null, "cor": null, "seconds": 4.28}, {"copii1": null, "copii2": null, "cor": null, "seconds": 8.56}, {"copii1": "Podul de piatră s-a dărâmat,", "copii2": "Podul de piatră s-a dărâmat,", "cor": "Podul de piatră s-a dărâmat,", "seconds": 4.28}, {"copii1": "A venit apa și l-a luat.", "copii2": "A venit apa și l-a luat.", "cor": "A venit apa și l-a luat.", "seconds": 4.28}, {"copii1": "Vom face altul pe râu în jos,", "copii2": "Vom face altul pe râu în jos,", "cor": "Vom face altul pe râu în jos,", "seconds": 4.28}, {"copii1": "Altul mai trainic și mai frumos.", "copii2": "Altul mai trainic și mai frumos.", "cor": "Altul mai trainic și mai frumos.", "seconds": 4.28}, {"copii1": null, "copii2": null, "cor": null, "seconds": 19.02}]};
const SAMPLE46 = {"name": "A ram sam sam", "prepSeconds": 0.6, "defaultLineSeconds": 2.2, "audio": "ARAM_SAM_SAM_AUDIO", "voiceAudio": "ARAM_SAM_SAM_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 3.06}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 3.02}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 2.94}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 3.02}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 3.16}, {"copii1": null, "copii2": null, "cor": "Repetăm și învățăm!", "seconds": 2.34}, {"copii1": null, "copii2": "A ram sam sam, a ram sam sam", "cor": null, "seconds": 2.6}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 2.52}, {"copii1": null, "copii2": "A ram sam sam, a ram sam sam", "cor": null, "seconds": 2.56}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 2.52}, {"copii1": null, "copii2": "Arafi, arafi", "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 2.54}, {"copii1": null, "copii2": "Arafi, arafi", "cor": null, "seconds": 2.54}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 2.66}, {"copii1": null, "copii2": null, "cor": "Repetăm și ne distrăm!", "seconds": 2.0}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 2.26}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 2.16}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 2.2}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 2.18}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 2.2}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 2.18}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 2.16}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 2.38}, {"copii1": null, "copii2": null, "cor": "Mai rapid, nu fi timid!", "seconds": 1.68}, {"copii1": null, "copii2": "A ram sam sam, a ram sam sam", "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 1.96}, {"copii1": null, "copii2": "A ram sam sam, a ram sam sam", "cor": null, "seconds": 1.88}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 1.86}, {"copii1": null, "copii2": "Arafi, arafi", "cor": null, "seconds": 1.94}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 1.88}, {"copii1": null, "copii2": "Arafi, arafi", "cor": null, "seconds": 1.92}, {"copii1": null, "copii2": "Guli guli guli guli guli ram sam sam", "cor": null, "seconds": 2.04}, {"copii1": null, "copii2": null, "cor": "Vorbele, mai repede!", "seconds": 1.54}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 1.74}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 1.8}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": null, "cor": null, "seconds": 1.64}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 1.72}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 1.72}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 1.72}, {"copii1": "Arafi, arafi", "copii2": null, "cor": null, "seconds": 1.72}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": null, "cor": null, "seconds": 1.84}, {"copii1": null, "copii2": null, "cor": "E ușor, hai toți în cor!", "seconds": 1.4}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": "A ram sam sam, a ram sam sam", "cor": "A ram sam sam, a ram sam sam", "seconds": 1.62}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": "Guli guli guli guli guli ram sam sam", "cor": "Guli guli guli guli guli ram sam sam", "seconds": 1.58}, {"copii1": "A ram sam sam, a ram sam sam", "copii2": "A ram sam sam, a ram sam sam", "cor": "A ram sam sam, a ram sam sam", "seconds": 1.5}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": "Guli guli guli guli guli ram sam sam", "cor": "Guli guli guli guli guli ram sam sam", "seconds": 1.6}, {"copii1": "Arafi, arafi", "copii2": "Arafi, arafi", "cor": "Arafi, arafi", "seconds": 1.56}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": "Guli guli guli guli guli ram sam sam", "cor": "Guli guli guli guli guli ram sam sam", "seconds": 1.56}, {"copii1": "Arafi, arafi", "copii2": "Arafi, arafi", "cor": "Arafi, arafi", "seconds": 1.54}, {"copii1": "Guli guli guli guli guli ram sam sam", "copii2": "Guli guli guli guli guli ram sam sam", "cor": "Guli guli guli guli guli ram sam sam", "seconds": 1.64}, {"copii1": null, "copii2": null, "cor": null, "seconds": 0.3}]};
const SAMPLE47 = {"name": "Elefantul Cici", "prepSeconds": 8.0, "defaultLineSeconds": 4.0, "audio": "ELEFANTUL_CICI_AUDIO", "voiceAudio": "ELEFANTUL_CICI_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Elefantul Cici și-a pierdut cipicii", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "Și acuma plânge și-i cere furnicii", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "copii2": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "cor": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "seconds": 4.0}, {"copii1": "Că mă-nfurii tare și calc pe mușuroi!", "copii2": "Că mă-nfurii tare și calc pe mușuroi!", "cor": "Că mă-nfurii tare și calc pe mușuroi!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Furnicuța țipă: Pleacă de aici!", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Eu sunt mică, mică și am cipicii mici.", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Cu cipicii tăi... nu am ce să fac.", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Caută-i mai bine la tine în dulap.", "cor": null, "seconds": 4.0}, {"copii1": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "copii2": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "cor": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "seconds": 4.0}, {"copii1": "Că mă-nfurii tare și calc pe mușuroi!", "copii2": "Că mă-nfurii tare și calc pe mușuroi!", "cor": "Că mă-nfurii tare și calc pe mușuroi!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Bine, recunosc... am luat ai tăi cipici...", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Vreau să deschid în ei magazin pentru furnici.", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Într-un cipic vor fi un teatru și-o grădină...", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "În doi fac magazine și-n ultimul, piscină.", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "La mine sunt cipicii și nu ți-i dau înapoi!", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Îi folosesc, mai bine, eu... șef de mușuroi.", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Când totul va fi gata, te invităm aici,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Să faci baie-n piscină și să-ți cumperi cipici.", "cor": null, "seconds": 4.0}, {"copii1": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "copii2": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "cor": "Unde-mi sunt cipicii? Dă-mi-i înapoi!", "seconds": 4.0}, {"copii1": "Că mă-nfurii tare și calc pe mușuroi!", "copii2": "Că mă-nfurii tare și calc pe mușuroi!", "cor": "Că mă-nfurii tare și calc pe mușuroi!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Poftim cipicii, Cici, cu tine am glumit,", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Dar data viitoare nu ți-i mai dau, promit!", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Un lucru să ții minte, eu azi te-am învățat:", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "De lucruri să ai grijă, să fii mai ordonat!", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.0}, {"copii1": "Am înțeles, furnică, eu azi am învățat:", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "De lucruri să am grijă, voi fi mai ordonat!", "copii2": "De lucruri să am grijă, voi fi mai ordonat!", "cor": "De lucruri să am grijă, voi fi mai ordonat!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 1.5}]};
const SAMPLE48 = {"name": "Bărcuța", "prepSeconds": 10.06, "defaultLineSeconds": 3.6, "audio": "O_BARCUTA_AUDIO", "voiceAudio": "O_BARCUTA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "A fost cândva, o barcă mititică", "copii2": null, "cor": null, "seconds": 3.62}, {"copii1": "Ce se temea că poate ea se strică", "copii2": null, "cor": null, "seconds": 3.58}, {"copii1": "Ea își dorea să meargă fără frică", "copii2": null, "cor": null, "seconds": 3.62}, {"copii1": "Dar nu putea, nu naviga", "copii2": null, "cor": null, "seconds": 1.92}, {"copii1": "Și tare mult se necăjea...", "copii2": null, "cor": null, "seconds": 2.32}, {"copii1": null, "copii2": "S-au dus în zbor o săptămână, două și-ncă una", "cor": null, "seconds": 4.68}, {"copii1": null, "copii2": "A trei și a patra și a cincea, ele trec într-una", "cor": null, "seconds": 4.48}, {"copii1": null, "copii2": "A șasea și a șaptea, noapte, zi, era totuna!", "cor": null, "seconds": 4.48}, {"copii1": null, "copii2": "Bărcuța tot nu reușea să navigheze, nu putea!", "cor": null, "seconds": 4.48}, {"copii1": null, "copii2": null, "cor": "Povestea noastră, probabil, e cam lungă", "seconds": 3.56}, {"copii1": null, "copii2": null, "cor": "Pân' la final, mai are să ajungă", "seconds": 3.6}, {"copii1": null, "copii2": null, "cor": "Dar au venit prieteni să străpungă", "seconds": 3.58}, {"copii1": null, "copii2": null, "cor": "Blocajul greu și s-o ajute, s-o ajute se putea!", "seconds": 4.02}, {"copii1": null, "copii2": null, "cor": null, "seconds": 7.64}, {"copii1": null, "copii2": "A fost cândva, o barcă mititică", "cor": null, "seconds": 3.56}, {"copii1": null, "copii2": "Ce se temea că poate ea se strică", "cor": null, "seconds": 3.58}, {"copii1": null, "copii2": "Ea își dorea să meargă fără frică", "cor": null, "seconds": 3.6}, {"copii1": null, "copii2": "Dar nu putea, nu naviga", "cor": null, "seconds": 2.0}, {"copii1": null, "copii2": "Și tare mult se necăjea...", "cor": null, "seconds": 2.48}, {"copii1": "S-au dus în zbor o săptămână, două și-ncă una", "copii2": null, "cor": null, "seconds": 4.46}, {"copii1": "A trei și a patra și a cincea, ele trec într-una", "copii2": null, "cor": null, "seconds": 4.48}, {"copii1": "A șasea și a șaptea, noapte, zi, era totuna!", "copii2": null, "cor": null, "seconds": 4.54}, {"copii1": "Bărcuța tot nu reușea să navigheze, nu putea!", "copii2": null, "cor": null, "seconds": 4.42}, {"copii1": null, "copii2": null, "cor": "Povestea noastră, probabil, e cam lungă", "seconds": 3.56}, {"copii1": null, "copii2": null, "cor": "Pân' la final, mai are să ajungă", "seconds": 3.62}, {"copii1": null, "copii2": null, "cor": "Dar au venit prieteni să străpungă", "seconds": 3.54}, {"copii1": null, "copii2": null, "cor": "Blocajul greu și s-o ajute, s-o ajute se putea!", "seconds": 4.02}, {"copii1": null, "copii2": null, "cor": null, "seconds": 25.47}]};
const SAMPLE49 = {"name": "Iepuraș coconaș", "prepSeconds": 13.18, "defaultLineSeconds": 2.55, "audio": "IEPURAS_COCONAS_AUDIO", "voiceAudio": "IEPURAS_COCONAS_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Iepuraș coconaș,", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": null, "copii2": "A fugit peste imaș", "cor": null, "seconds": 2.55}, {"copii1": "Și s-a dus colo sus,", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": null, "copii2": "Într-o tufă s-a ascuns!", "cor": null, "seconds": 2.55}, {"copii1": "Dar Dulău, câine rău,", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": null, "copii2": "L-a gonit din cuibul său", "cor": null, "seconds": 2.55}, {"copii1": "Și-a fugit speriat", "copii2": "Și-a fugit speriat", "cor": "Și-a fugit speriat", "seconds": 2.55}, {"copii1": "Colo-n codru-ntunecat!", "copii2": "Colo-n codru-ntunecat!", "cor": "Colo-n codru-ntunecat!", "seconds": 2.55}, {"copii1": null, "copii2": null, "cor": null, "seconds": 10.22}, {"copii1": null, "copii2": "Iepuraș coconaș,", "cor": null, "seconds": 2.55}, {"copii1": "A fugit peste imaș", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": null, "copii2": "Și s-a dus colo sus,", "cor": null, "seconds": 2.55}, {"copii1": "Într-o tufă s-a ascuns!", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": null, "copii2": "Dar Dulău, câine rău,", "cor": null, "seconds": 2.55}, {"copii1": "L-a gonit din cuibul său", "copii2": null, "cor": null, "seconds": 2.55}, {"copii1": "Și-a fugit speriat", "copii2": "Și-a fugit speriat", "cor": "Și-a fugit speriat", "seconds": 2.55}, {"copii1": "Colo-n codru-ntunecat!", "copii2": "Colo-n codru-ntunecat!", "cor": "Colo-n codru-ntunecat!", "seconds": 2.55}, {"copii1": null, "copii2": null, "cor": null, "seconds": 7.9}]};
const SAMPLE50 = {"name": "Melc, melc, codobelc", "prepSeconds": 2.42, "defaultLineSeconds": 2.4, "audio": "MELC_CODO_AUDIO", "voiceAudio": "MELC_CODO_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Melc, melc, codobelc,", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Scoate coarne bourești", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și te du la baltă,", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și bea apă caldă;", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și te du la Dunăre,", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și bea apă tulbure;", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și te urcă pe buștean,", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": "Și mănâncă leuștean.", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Melc, melc, codobelc,", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Scoate coarne bourești", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și te du la baltă,", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și bea apă caldă;", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și te du la Dunăre,", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și bea apă tulbure;", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și te urcă pe buștean,", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Și mănâncă leuștean.", "cor": null, "seconds": 2.4}, {"copii1": "Melc, melc, codobelc,", "copii2": "Melc, melc, codobelc,", "cor": "Melc, melc, codobelc,", "seconds": 2.4}, {"copii1": "Scoate coarne bourești", "copii2": "Scoate coarne bourești", "cor": "Scoate coarne bourești", "seconds": 3.8}, {"copii1": null, "copii2": null, "cor": null, "seconds": 7.78}]};
const SAMPLE51 = {"name": "Rățuștele mele", "prepSeconds": 9.0, "defaultLineSeconds": 4.0, "audio": "RATUSTELE_AUDIO", "voiceAudio": "RATUSTELE_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Rățuștele mele pe apă s-au dus", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Rățuștele mele pe apă s-au dus", "cor": null, "seconds": 4.0}, {"copii1": "Stau cu capu-n apă și codița-n sus", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Stau cu capu-n apă și codița-n sus", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Rățuștele mele înoată în iaz", "cor": null, "seconds": 4.0}, {"copii1": "Rățuștele mele înoată în iaz", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Dau din aripioare și fac mare haz", "cor": null, "seconds": 4.0}, {"copii1": "Dau din aripioare și fac mare haz", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "După atâta joacă foamea le-a venit", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "După atâta joacă foamea le-a venit", "cor": null, "seconds": 4.0}, {"copii1": "Și pornesc grăbite drept la pescuit", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Și pornesc grăbite drept la pescuit", "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Au mâncat mult pește și s-au săturat", "cor": null, "seconds": 4.0}, {"copii1": "Au mâncat mult pește și s-au săturat", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": "Una după alta, spre casă-au plecat", "cor": null, "seconds": 4.0}, {"copii1": "Una după alta, spre casă-au plecat", "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 4.0}, {"copii1": "Mergând către casă ele măcănesc", "copii2": "Mergând către casă ele măcănesc", "cor": "Mergând către casă ele măcănesc", "seconds": 4.0}, {"copii1": "Mergând către casă ele măcănesc", "copii2": "Mergând către casă ele măcănesc", "cor": "Mergând către casă ele măcănesc", "seconds": 4.0}, {"copii1": "Stau apoi la umbră și se odihnesc", "copii2": "Stau apoi la umbră și se odihnesc", "cor": "Stau apoi la umbră și se odihnesc", "seconds": 4.0}, {"copii1": "Stau apoi la umbră și se odihnesc", "copii2": "Stau apoi la umbră și se odihnesc", "cor": "Stau apoi la umbră și se odihnesc", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 6.0}]};
const SAMPLE52 = {"name": "Albinuța mea", "prepSeconds": 23.44, "defaultLineSeconds": 4.0, "audio": "ALBINUTA_AUDIO", "voiceAudio": "ALBINUTA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Zum, zum, zum, albinuța mea,", "copii2": null, "cor": null, "seconds": 4.16}, {"copii1": "Prin câmpii și prin răzoare,", "copii2": null, "cor": null, "seconds": 2.7}, {"copii1": "Alergăm din floare-n floare,", "copii2": null, "cor": null, "seconds": 2.16}, {"copii1": "Zum, zum, zum, albinuța mea", "copii2": null, "cor": null, "seconds": 5.08}, {"copii1": "Zum, zum, zum, albinuța mea", "copii2": "Zum, zum, zum, albinuța mea", "cor": "Zum, zum, zum, albinuța mea", "seconds": 4.26}, {"copii1": null, "copii2": null, "cor": null, "seconds": 5.16}, {"copii1": null, "copii2": "Zum, zum, zum, albinuța mea,", "cor": null, "seconds": 4.18}, {"copii1": null, "copii2": "Căutăm prin floricele,", "cor": null, "seconds": 2.66}, {"copii1": null, "copii2": "Și-adunăm mierea din ele,", "cor": null, "seconds": 2.26}, {"copii1": null, "copii2": "Zum, zum, zum, albinuța mea", "cor": null, "seconds": 4.9}, {"copii1": "Zum, zum, zum, albinuța mea", "copii2": "Zum, zum, zum, albinuța mea", "cor": "Zum, zum, zum, albinuța mea", "seconds": 4.18}, {"copii1": null, "copii2": null, "cor": null, "seconds": 5.08}, {"copii1": "Zum, zum, zum, albinuța mea,", "copii2": "Zum, zum, zum, albinuța mea,", "cor": "Zum, zum, zum, albinuța mea,", "seconds": 4.36}, {"copii1": "Ne-am întors cu toate-acasă,", "copii2": "Ne-am întors cu toate-acasă,", "cor": "Ne-am întors cu toate-acasă,", "seconds": 2.72}, {"copii1": "Și-am adus mâncare aleasă,", "copii2": "Și-am adus mâncare aleasă,", "cor": "Și-am adus mâncare aleasă,", "seconds": 2.4}, {"copii1": "Zum, zum, zum, albinuța mea", "copii2": "Zum, zum, zum, albinuța mea", "cor": "Zum, zum, zum, albinuța mea", "seconds": 4.68}, {"copii1": "Zum, zum, zum, albinuța mea", "copii2": "Zum, zum, zum, albinuța mea", "cor": "Zum, zum, zum, albinuța mea", "seconds": 4.52}, {"copii1": null, "copii2": null, "cor": null, "seconds": 10.3}]};
const SAMPLE53 = {"name": "Azi Grivei e mânios", "prepSeconds": 9.6, "defaultLineSeconds": 2.4, "audio": "AZI_GRIVEI_E_MANIOS_AUDIO", "voiceAudio": "AZI_GRIVEI_E_MANIOS_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Azi Grivei e mânios", "copii2": null, "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.5}, {"copii1": null, "copii2": "Nu răzbește cu un os", "cor": null, "seconds": 3.2}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.55}, {"copii1": "Mârâie și se frământă", "copii2": null, "cor": null, "seconds": 2.35}, {"copii1": null, "copii2": "Zici că s-ar lua la trântă", "cor": null, "seconds": 2.41}, {"copii1": null, "copii2": "Azi Grivei e mânios", "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.64}, {"copii1": "Se zbârlește dacă-l chemi", "copii2": null, "cor": null, "seconds": 3.35}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.5}, {"copii1": null, "copii2": "Pe ciolan se aruncă ghem", "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.4}, {"copii1": "Din privire parcă spune", "copii2": null, "cor": null, "seconds": 2.35}, {"copii1": null, "copii2": "Stai să vezi că-l voi răpune", "cor": null, "seconds": 2.6}, {"copii1": null, "copii2": "Azi Grivei e mânios", "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.6}, {"copii1": "Azi Grivei e mânios", "copii2": null, "cor": null, "seconds": 3.2}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.55}, {"copii1": null, "copii2": "Nu răzbește cu un os", "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.5}, {"copii1": "Mârâie și se frământă", "copii2": null, "cor": null, "seconds": 2.35}, {"copii1": null, "copii2": "Zici că s-ar lua la trântă", "cor": null, "seconds": 2.5}, {"copii1": null, "copii2": "Azi Grivei e mânios", "cor": null, "seconds": 3.25}, {"copii1": "Ham, ham!", "copii2": "Ham, ham!", "cor": "Ham, ham!", "seconds": 1.35}, {"copii1": "Mârâie și se frământă", "copii2": null, "cor": null, "seconds": 2.35}, {"copii1": null, "copii2": "Zici că s-ar lua la trântă", "cor": null, "seconds": 2.55}, {"copii1": "Azi Grivei e mânios", "copii2": "Azi Grivei e mânios", "cor": "Azi Grivei e mânios", "seconds": 3.25}, {"copii1": null, "copii2": null, "cor": null, "seconds": 0.85}]};
const SAMPLE54 = {"name": "Banana", "prepSeconds": 23.08, "defaultLineSeconds": 3.0, "audio": "VALAHIA_BANANA_AUDIO", "voiceAudio": "VALAHIA_BANANA_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": null, "cor": "Suzana, eu te spun lu' mama, mi-ai furat banana", "seconds": 9.24}, {"solo": null, "cor": "Nu mă mai joc, nu! Mama, mi-au furat banana", "seconds": 5.44}, {"solo": null, "cor": "Roxana și Suzana, nu mă mai joc, nu!", "seconds": 6.19}, {"solo": null, "cor": "Banana!", "seconds": 1.29}, {"solo": "Hei, Roxana, dă-mi înapoi banana", "cor": null, "seconds": 3.76}, {"solo": "Dacă nu mi-o dai, mă supăr rău", "cor": null, "seconds": 1.64}, {"solo": "Și te spun direct lu' mama", "cor": null, "seconds": 2.28}, {"solo": "Asta-i banana mea, e-o banană prețioasă", "cor": null, "seconds": 2.8}, {"solo": "Se mănâncă numai după, după, după masă", "cor": null, "seconds": 3.08}, {"solo": "Zi-le, mamă, te rog, lu' Roxana și Suzana", "cor": null, "seconds": 2.6}, {"solo": "Că m-am supărat pe ele, să-mi dea înapoi banana", "cor": null, "seconds": 2.48}, {"solo": "Dați-mi, fetelor, banana, că m-am enervat", "cor": null, "seconds": 2.56}, {"solo": "Niciodată așa ceva nu mi s-a mai întâmplat", "cor": null, "seconds": 2.36}, {"solo": null, "cor": "Vreau banana, vreau banana înapoi", "seconds": 3.48}, {"solo": null, "cor": "Vreau banana, e banana mea", "seconds": 2.96}, {"solo": null, "cor": "Vreau banana, vreau banana înapoi", "seconds": 3.16}, {"solo": null, "cor": "Toată lumea sus! Banana!", "seconds": 2.0}, {"solo": null, "cor": "Suzana, eu te spun lu' mama, mi-ai furat banana", "seconds": 7.28}, {"solo": null, "cor": "Nu mă mai joc, nu! Mama, mi-au furat banana", "seconds": 5.48}, {"solo": null, "cor": "Roxana și Suzana, nu mă mai joc, nu!", "seconds": 6.18}, {"solo": null, "cor": "Banana!", "seconds": 1.3}, {"solo": "Spune-le, mamă, te rog, lu' Roxana și Suzana", "cor": null, "seconds": 3.0}, {"solo": "Să facă bine să-mi aducă înapoi banana", "cor": null, "seconds": 2.76}, {"solo": "Era a mea, n-o dădeam la nimenea", "cor": null, "seconds": 3.16}, {"solo": "Dar nu știu cum, prin ce metodă, au pus mâna pe ea", "cor": null, "seconds": 2.08}, {"solo": "Banana-i aliment foarte consistent", "cor": null, "seconds": 3.2}, {"solo": "D-aia toată lumea îl mănâncă permanent", "cor": null, "seconds": 2.6}, {"solo": "Banana nu îngrașă, banana nu slăbește", "cor": null, "seconds": 3.08}, {"solo": "Banana africană-n gură se topește", "cor": null, "seconds": 2.76}, {"solo": null, "cor": "Vreau banana, vreau banana înapoi", "seconds": 3.6}, {"solo": null, "cor": "Vreau banana, e banana mea", "seconds": 3.04}, {"solo": null, "cor": "Vreau banana, vreau banana înapoi", "seconds": 2.98}, {"solo": null, "cor": "Toată lumea sus! Banana!", "seconds": 0.78}, {"solo": null, "cor": "Suzana, eu te spun lu' mama, mi-ai furat banana", "seconds": 9.44}, {"solo": null, "cor": "Nu mă mai joc, nu! Mama, mi-au furat banana", "seconds": 5.44}, {"solo": null, "cor": "Roxana și Suzana, nu mă mai joc, nu!", "seconds": 6.07}, {"solo": null, "cor": "Banana!", "seconds": 2.81}, {"solo": null, "cor": "Mi-ai furat banana, dă-mi-o înapoi!", "seconds": 5.0}, {"solo": null, "cor": "Mi-ai furat banana, dă-mi-o înapoi!", "seconds": 5.0}, {"solo": null, "cor": "Mi-ai furat banana, era banana mea", "seconds": 5.0}, {"solo": null, "cor": "Dă-mi-o înapoi!", "seconds": 4.68}, {"solo": null, "cor": "Mama, mi-au furat banana, Roxana și Suzana", "seconds": 5.44}, {"solo": null, "cor": "Nu mă mai joc, nu!", "seconds": 5.2}, {"solo": null, "cor": "Suzana, eu te spun lu' mama, mi-ai furat banana", "seconds": 9.4}, {"solo": null, "cor": "Nu mă mai joc, nu! Mama, mi-au furat banana", "seconds": 5.48}, {"solo": null, "cor": "Roxana și Suzana, nu mă mai joc, nu!", "seconds": 5.86}, {"solo": null, "cor": "Suzana, eu te spun lu' mama, mi-ai furat banana", "seconds": 5.66}, {"solo": null, "cor": "Nu mă mai joc, nu!", "seconds": 5.08}, {"solo": null, "cor": null, "seconds": 2.16}]};
const SAMPLE55 = {"name": "Let It Snow", "prepSeconds": 9.5, "defaultLineSeconds": 3.5, "audio": "LET_IT_SNOW_AUDIO", "voiceAudio": "LET_IT_SNOW_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Oh, the weather outside is frightful", "cor": null, "seconds": 3.46}, {"solo": "But the fire is so delightful", "cor": null, "seconds": 3.81}, {"solo": "And since we've no place to go", "cor": null, "seconds": 3.29}, {"solo": "Let it snow, let it snow, let it snow", "cor": "Let it snow, let it snow, let it snow", "seconds": 3.61}, {"solo": "Man, it doesn't show signs of stopping", "cor": null, "seconds": 3.41}, {"solo": "And I've brought me some corn for popping", "cor": null, "seconds": 3.98}, {"solo": "The lights are turned way down low", "cor": null, "seconds": 3.13}, {"solo": "Let it snow, let it snow, let it snow", "cor": "Let it snow, let it snow, let it snow", "seconds": 4.02}, {"solo": "When we finally kiss goodnight", "cor": null, "seconds": 3.05}, {"solo": "How I'll hate going out in the storm", "cor": null, "seconds": 3.72}, {"solo": "But if you really hold me tight", "cor": null, "seconds": 3.9}, {"solo": "All the way home, I'll be warm", "cor": null, "seconds": 3.13}, {"solo": "And the fire is slowly dying", "cor": null, "seconds": 3.57}, {"solo": "And my dear, we're still goodbyeing", "cor": null, "seconds": 3.54}, {"solo": "But as long as you love me so", "cor": null, "seconds": 3.34}, {"solo": "Let it snow, let it snow, let it snow", "cor": "Let it snow, let it snow, let it snow", "seconds": 3.47}, {"solo": null, "cor": null, "seconds": 15.02}, {"solo": "When we finally kiss goodnight", "cor": null, "seconds": 2.96}, {"solo": "How I'll hate going out in the storm", "cor": null, "seconds": 3.83}, {"solo": "But if you really hold me tight", "cor": null, "seconds": 3.81}, {"solo": "All the way home, I'll be warm", "cor": null, "seconds": 2.86}, {"solo": "Oh, the fire is slowly dying", "cor": null, "seconds": 3.59}, {"solo": "And my dear, we're still goodbyeing", "cor": null, "seconds": 3.6}, {"solo": "But as long as you love me so", "cor": null, "seconds": 3.4}, {"solo": "Let it snow, let it snow, let it snow", "cor": "Let it snow, let it snow, let it snow", "seconds": 7.9}, {"solo": null, "cor": null, "seconds": 3.92}]};
const SAMPLE56 = {"name": "Baby It's Cold Outside", "prepSeconds": 8.57, "defaultLineSeconds": 2.2, "audio": "BABY_COLD_AUDIO", "voiceAudio": "BABY_COLD_VOICE_AUDIO", "tracks": [{"id": "el", "name": "EL", "color": "#50afff"}, {"id": "ea", "name": "EA", "color": "#ff6eaf"}], "rows": [{"el": null, "ea": "I really can't stay", "seconds": 1.79}, {"el": "Baby, it's cold outside", "ea": null, "seconds": 2.52}, {"el": null, "ea": "I've got to go away", "seconds": 1.68}, {"el": "Baby, it's cold outside", "ea": null, "seconds": 2.37}, {"el": null, "ea": "This evening has been", "seconds": 1.68}, {"el": "Hoping that you'd drop in", "ea": null, "seconds": 1.05}, {"el": null, "ea": "So, very nice", "seconds": 2.09}, {"el": "I'll hold your hands, they're just like ice", "ea": null, "seconds": 3.73}, {"el": null, "ea": "My mother will start to worry", "seconds": 2.18}, {"el": "Beautiful, what's your hurry?", "ea": null, "seconds": 2.04}, {"el": null, "ea": "My father will be pacing the floor", "seconds": 2.13}, {"el": "Listen to that fireplace roar", "ea": null, "seconds": 2.06}, {"el": null, "ea": "So, really I'd better scurry", "seconds": 2.24}, {"el": "Beautiful, please don't hurry", "ea": null, "seconds": 2.15}, {"el": null, "ea": "But maybe just a half a drink more", "seconds": 1.88}, {"el": "I'll put some records on while I pour", "ea": null, "seconds": 2.08}, {"el": null, "ea": "The neighbors might think", "seconds": 1.93}, {"el": "Baby, it's bad out there", "ea": null, "seconds": 2.0}, {"el": null, "ea": "Say, what's in this drink?", "seconds": 1.88}, {"el": "No cabs to be had out there", "ea": null, "seconds": 2.61}, {"el": null, "ea": "I wish I knew how", "seconds": 1.71}, {"el": "Your eyes are like starlight now", "ea": null, "seconds": 1.69}, {"el": null, "ea": "To break this spell", "seconds": 1.51}, {"el": "I'll take your hat, your hair looks swell", "ea": null, "seconds": 3.56}, {"el": null, "ea": "I ought to say, \"No, no, no sir\"", "seconds": 2.36}, {"el": "Mind if I move in closer?", "ea": null, "seconds": 1.74}, {"el": null, "ea": "At least I'm gonna say that I tried", "seconds": 2.23}, {"el": "What's the sense in hurting my pride?", "ea": null, "seconds": 2.09}, {"el": null, "ea": "I really can't stay", "seconds": 1.84}, {"el": "Baby, don't hold out", "ea": null, "seconds": 1.45}, {"el": "Baby, it's cold outside", "ea": "Baby, it's cold outside", "seconds": 5.08}, {"el": null, "ea": "Ugh, you're very pushy, you know?", "seconds": 3.03}, {"el": "I'd like to think of it as opportunistic", "ea": null, "seconds": 5.36}, {"el": null, "ea": "I simply must go", "seconds": 1.87}, {"el": "Baby, it's cold outside", "ea": null, "seconds": 2.29}, {"el": null, "ea": "The answer is, \"No\"", "seconds": 1.76}, {"el": "But, baby, it's cold outside", "ea": null, "seconds": 2.61}, {"el": null, "ea": "The welcome has been", "seconds": 1.59}, {"el": "How lucky that you dropped in", "ea": null, "seconds": 0.89}, {"el": null, "ea": "So nice and warm", "seconds": 2.67}, {"el": "Look out the window at that storm", "ea": null, "seconds": 3.13}, {"el": null, "ea": "My sister will be suspicious", "seconds": 2.42}, {"el": "Gosh, your lips look delicious", "ea": null, "seconds": 1.93}, {"el": null, "ea": "My brother will be there at the door", "seconds": 2.19}, {"el": "Waves upon a tropical shore", "ea": null, "seconds": 1.97}, {"el": null, "ea": "My maiden aunt's mind is vicious", "seconds": 2.3}, {"el": "Gosh, your lips are delicious", "ea": null, "seconds": 2.05}, {"el": null, "ea": "But maybe just a cigarette more", "seconds": 2.12}, {"el": "Never such a blizzard before", "ea": null, "seconds": 2.51}, {"el": null, "ea": "I've got to get home", "seconds": 1.43}, {"el": "Baby, you'll freeze out there", "ea": null, "seconds": 2.13}, {"el": null, "ea": "Say, lend me your comb?", "seconds": 1.79}, {"el": "It's up to your knees out there", "ea": null, "seconds": 2.54}, {"el": null, "ea": "You've really been grand", "seconds": 1.62}, {"el": "I thrill when I touch your hand", "ea": null, "seconds": 1.46}, {"el": null, "ea": "But don't you see?", "seconds": 1.8}, {"el": "How can you do this thing to me?", "ea": null, "seconds": 3.48}, {"el": null, "ea": "There's bound to be talk tomorrow", "seconds": 2.28}, {"el": "Think of my life-long sorrow", "ea": null, "seconds": 1.89}, {"el": null, "ea": "At least there will be plenty implied", "seconds": 2.22}, {"el": "If you got pneumonia and died", "ea": null, "seconds": 2.02}, {"el": null, "ea": "I really can't stay", "seconds": 1.68}, {"el": "Get over that hold out", "ea": null, "seconds": 1.65}, {"el": "Baby, it's cold", "ea": "Baby, it's cold", "seconds": 3.28}, {"el": "Baby, it's cold outside", "ea": "Baby, it's cold outside", "seconds": 5.56}, {"el": null, "ea": "Okay, fine, just another drink", "seconds": 3.43}, {"el": "That took a lot of convincing", "ea": null, "seconds": 3.13}, {"el": null, "ea": null, "seconds": 4.25}]};
const SAMPLE57 = {"name": "Fulgi de nea", "prepSeconds": 8.0, "defaultLineSeconds": 2.64, "audio": "FULGI_DE_NEA_AUDIO", "voiceAudio": "FULGI_DE_NEA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": null, "copii2": null, "cor": "Fulgi de nea, mii și mii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Strada și pomii au haine argintii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, cad din cer", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Nasul și obrajii sunt roșii de ger", "seconds": 2.405}, {"copii1": "Mii de stele de zăpadă, fulgii argintii", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": "Vin din nori pufoși și gri", "cor": null, "seconds": 2.405}, {"copii1": "Neaua s-a depus pe stradă", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": "Hai cu sania, copii!", "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, mii și mii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Strada și pomii au haine argintii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, cad din cer", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Nasul și obrajii sunt roșii de ger", "seconds": 2.405}, {"copii1": null, "copii2": "Voie bună, veselie", "cor": null, "seconds": 2.405}, {"copii1": "Râs cu poftă, nebunii", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": "Iarna este-o bucurie", "cor": null, "seconds": 2.405}, {"copii1": "Când vin fulgii argintii", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, mii și mii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Strada și pomii au haine argintii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, cad din cer", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Nasul și obrajii sunt roșii de ger", "seconds": 2.405}, {"copii1": "Ce minune este iarna", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": "Tot ce vezi e ca-n povești", "cor": null, "seconds": 2.405}, {"copii1": "Pe covorul alb ca spuma", "copii2": null, "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": "Sari, te joci, te tăvălești", "cor": null, "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Fulgi de nea, mii și mii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": "Strada și pomii au haine argintii", "seconds": 2.405}, {"copii1": null, "copii2": null, "cor": null, "seconds": 3.55}]};
const SAMPLE58 = {"name": "Cerul și pământul", "prepSeconds": 11.5, "defaultLineSeconds": 3.0, "audio": "CERUL_SI_PAMANTUL_AUDIO", "voiceAudio": "CERUL_SI_PAMANTUL_VOICE_AUDIO", "tracks": [{"id": "solo", "name": "SOLO", "color": "#50afff"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"solo": "Cerul și pământul, cerul și pământul", "cor": null, "seconds": 4.9}, {"solo": "În cântec răsună", "cor": null, "seconds": 3.8}, {"solo": "Îngeri și oameni, îngeri și oameni", "cor": null, "seconds": 5.5}, {"solo": "Cântă împreună", "cor": null, "seconds": 2.7}, {"solo": "Hristos se naște", "cor": "Hristos se naște", "seconds": 3.0}, {"solo": "Domnul coboară", "cor": "Domnul coboară", "seconds": 2.9}, {"solo": "Îngerii cântă", "cor": "Îngerii cântă", "seconds": 2.6}, {"solo": "Magii Îl adoră", "cor": "Magii Îl adoră", "seconds": 2.9}, {"solo": "Păstori aleargă, ieslea o-nconjoară", "cor": "Păstori aleargă, ieslea o-nconjoară", "seconds": 4.6}, {"solo": "Mari minuni se întâmplară", "cor": "Mari minuni se întâmplară", "seconds": 2.9}, {"solo": null, "cor": null, "seconds": 9.3}, {"solo": "În Viflaim azi, în Viflaim azi", "cor": null, "seconds": 4.3}, {"solo": "E mare minune", "cor": null, "seconds": 4.3}, {"solo": "Vergură curată, vergură curată", "cor": null, "seconds": 4.6}, {"solo": "Fiu născu în lume", "cor": null, "seconds": 4.0}, {"solo": "Hristos se naște", "cor": "Hristos se naște", "seconds": 2.8}, {"solo": "Domnul coboară", "cor": "Domnul coboară", "seconds": 2.9}, {"solo": "Îngerii cântă", "cor": "Îngerii cântă", "seconds": 2.6}, {"solo": "Magii Îl adoră", "cor": "Magii Îl adoră", "seconds": 2.9}, {"solo": "Păstori aleargă, ieslea o-nconjoară", "cor": "Păstori aleargă, ieslea o-nconjoară", "seconds": 4.2}, {"solo": "Mari minuni se întâmplară", "cor": "Mari minuni se întâmplară", "seconds": 2.9}, {"solo": null, "cor": null, "seconds": 9.6}, {"solo": "Din răsărit vin, din răsărit vin", "cor": null, "seconds": 4.4}, {"solo": "Magi cu bucurie", "cor": null, "seconds": 4.3}, {"solo": "Cu dar de smirnă, cu dar de smirnă", "cor": null, "seconds": 5.4}, {"solo": "Aur și tămâie", "cor": null, "seconds": 3.0}, {"solo": "Hristos se naște", "cor": "Hristos se naște", "seconds": 2.9}, {"solo": "Domnul coboară", "cor": "Domnul coboară", "seconds": 3.1}, {"solo": "Îngerii cântă", "cor": "Îngerii cântă", "seconds": 2.5}, {"solo": "Magii Îl adoră", "cor": "Magii Îl adoră", "seconds": 2.9}, {"solo": "Păstori aleargă, ieslea o-nconjoară", "cor": "Păstori aleargă, ieslea o-nconjoară", "seconds": 4.1}, {"solo": "Mari minuni se întâmplară", "cor": "Mari minuni se întâmplară", "seconds": 2.9}, {"solo": null, "cor": null, "seconds": 12.8}, {"solo": "Păstori aleargă, ieslea o-nconjoară", "cor": "Păstori aleargă, ieslea o-nconjoară", "seconds": 4.5}, {"solo": "Mari minuni se întâmplară", "cor": "Mari minuni se întâmplară", "seconds": 3.0}, {"solo": null, "cor": null, "seconds": 24.59}]};
const SAMPLE59 = {"name": "Sus la poarta Raiului", "prepSeconds": 15.7, "defaultLineSeconds": 4.1, "audio": "SUS_LA_POARTA_AUDIO", "voiceAudio": "SUS_LA_POARTA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Sus la poarta Raiului", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Poarta Raiului", "cor": null, "seconds": 4.1}, {"copii1": "Paște turma Tatălui", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Turma Tatălui", "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Linu-i lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Bate vântul frunza lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": null, "seconds": 17.3}, {"copii1": null, "copii2": "Dar la poartă cine sta?", "cor": null, "seconds": 4.1}, {"copii1": "Oare cine sta?", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Stă chiar Maica Precista", "cor": null, "seconds": 4.1}, {"copii1": "Maica Precista", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Linu-i lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Bate vântul frunza lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": null, "seconds": 17.8}, {"copii1": "Lângă ea un legănel", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Da, un legănel", "cor": null, "seconds": 4.1}, {"copii1": "Cu un copilaș în el", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Copilaș în el", "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Linu-i lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Bate vântul frunza lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": null, "seconds": 17.9}, {"copii1": null, "copii2": "Copilașul când plângea", "cor": null, "seconds": 4.1}, {"copii1": "Puiul când plângea", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": "Maica Sfântă-L legăna", "cor": null, "seconds": 4.1}, {"copii1": "Maica-L legăna", "copii2": null, "cor": null, "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Linu-i lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Bate vântul frunza lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": null, "seconds": 1.8}, {"copii1": null, "copii2": null, "cor": "Linu-i lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Bate vântul frunza lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Lin și iară lin", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": null, "seconds": 7.92}]};
const SAMPLE60 = {"name": "Îngeri mii din ceruri cântă", "prepSeconds": 22.84, "defaultLineSeconds": 4.2, "audio": "INGERI_MII_AUDIO", "voiceAudio": "INGERI_MII_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Îngeri mii din ceruri cântă", "copii2": null, "cor": null, "seconds": 4.21}, {"copii1": null, "copii2": "Pe deasupra văilor", "cor": null, "seconds": 3.89}, {"copii1": "Munții bucuroși repetă", "copii2": null, "cor": null, "seconds": 4.24}, {"copii1": null, "copii2": "Armonia, cântul lor", "cor": null, "seconds": 4.42}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.41}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 4.12}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.33}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 5.98}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.63}, {"copii1": null, "copii2": "Ce-i cu bucuria voastră?", "cor": null, "seconds": 4.08}, {"copii1": "Voi, păstori, ce auziți?", "copii2": null, "cor": null, "seconds": 4.17}, {"copii1": null, "copii2": "Ce anunță ceru-n slavă?", "cor": null, "seconds": 4.38}, {"copii1": "Ce-ascultați așa uimiți?", "copii2": null, "cor": null, "seconds": 3.96}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.5}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 4.24}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.6}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 5.51}, {"copii1": null, "copii2": null, "cor": null, "seconds": 15.6}, {"copii1": "Pruncul sfânt cu chip de soare", "copii2": null, "cor": null, "seconds": 3.96}, {"copii1": null, "copii2": "E nespus de luminos", "cor": null, "seconds": 4.16}, {"copii1": "Sfinți părinți cu adorare", "copii2": null, "cor": null, "seconds": 4.26}, {"copii1": null, "copii2": "Îl veghează pe Hristos", "cor": null, "seconds": 4.09}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.7}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 4.1}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.36}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 5.97}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.69}, {"copii1": null, "copii2": "Vino azi la ieslea sfântă", "cor": null, "seconds": 3.95}, {"copii1": "Laudă să-I aduci smerit", "copii2": null, "cor": null, "seconds": 4.21}, {"copii1": null, "copii2": "Viața ta doar Lui predată", "cor": null, "seconds": 4.46}, {"copii1": "Pentru El e-un dar dorit", "copii2": null, "cor": null, "seconds": 4.12}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.29}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 4.37}, {"copii1": null, "copii2": null, "cor": "Glo-o-o-rie…", "seconds": 8.46}, {"copii1": null, "copii2": null, "cor": "S-a născut Mesia", "seconds": 5.52}, {"copii1": null, "copii2": null, "cor": null, "seconds": 12.56}]};
const SAMPLE61 = {"name": "Astăzi s-a născut Hristos", "prepSeconds": 9.92, "defaultLineSeconds": 2.4, "audio": "ASTAZI_S_A_NASCUT_HRISTOS_AUDIO", "voiceAudio": "ASTAZI_S_A_NASCUT_HRISTOS_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Astăzi s-a născut Hristos", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Mesia, chip luminos", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": "S-a născut dintr-o fecioară", "cor": null, "seconds": 2.4}, {"copii1": "În săracă ieslișoară", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": null, "seconds": 14.4}, {"copii1": "Mititel, înfășețel", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "În scutec de bumbăcel", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": "Vântul bate, nu-l răzbate", "cor": null, "seconds": 2.4}, {"copii1": "Neaua ninge, nu-l atinge", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": "Și de-acum până-n vecie", "copii2": null, "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": "Slava Domnului să fie", "cor": null, "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": "Lăudați și cântați", "seconds": 2.4}, {"copii1": null, "copii2": null, "cor": null, "seconds": 1.08}, {"copii1": null, "copii2": null, "cor": "Și vă bucurați!", "seconds": 2.6}, {"copii1": null, "copii2": null, "cor": null, "seconds": 0.4}]};
const SAMPLE62 = {"name": "Bună dimineața la Moș Ajun", "prepSeconds": 6.0, "defaultLineSeconds": 3.5, "audio": "BUNA_DIMINEATA_LA_MOS_AJUN_AUDIO", "voiceAudio": "BUNA_DIMINEATA_LA_MOS_AJUN_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": "Am venit și noi o dată,", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": "La un an cu sănătate,", "cor": null, "seconds": 3.0}, {"copii1": "Domnul sfânt să ne ajute,", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": "La covrigi și la nuci multe.", "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": null, "copii2": "Și la anul să venim,", "cor": null, "seconds": 3.0}, {"copii1": "Sănătoși să vă găsim!", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": "Și la anul să venim,", "cor": null, "seconds": 3.0}, {"copii1": "Sănătoși să vă găsim!", "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Bună dimineața la Moș Ajun!", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați, ne dați,", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": "Ne dați ori nu ne dați?", "seconds": 4.0}, {"copii1": null, "copii2": null, "cor": null, "seconds": 2.33}]};
const SAMPLE63 = {"name": "Altfel de colind", "prepSeconds": 8.0, "defaultLineSeconds": 3.92, "audio": "COLIND_ALTFEL_AUDIO", "voiceAudio": "COLIND_ALTFEL_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "copii1", "name": "COPII 1", "color": "#50afff"}, {"id": "copii2", "name": "COPII 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"copii1": "Seara aceasta e din toate serile", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Ninse de sărbători", "cor": null, "seconds": 3.92}, {"copii1": "Cea mai aleasă și, până în zori de zi", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Plină de colindători", "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": null, "copii2": "Și sub brad tuturor, din darul magilor", "cor": null, "seconds": 3.92}, {"copii1": "Lasă câte ceva", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Micul Iisus, căci dar din dar se face iar", "cor": null, "seconds": 3.92}, {"copii1": "Raiul, spre slava sa!", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": null, "seconds": 3.0}, {"copii1": "Noaptea aceasta-n ea are acel ceva", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Un har ieșit din comun", "cor": null, "seconds": 3.92}, {"copii1": "Fiți, așadar, mai buni și credeți în minuni", "copii2": null, "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": "Cel puțin de Crăciun", "cor": null, "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "Dalbe flori, leru-i ler,", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "veste mare din cer", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "A ajuns pe pământ:", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": "s-a născut Pruncul sfânt!", "seconds": 3.92}, {"copii1": null, "copii2": null, "cor": null, "seconds": 17.17}]};
const SAMPLE64 = {"name": "La poartă la Ștefan Vodă", "prepSeconds": 12.9, "defaultLineSeconds": 3.2, "audio": "LA_POARTA_LA_STEFAN_VODA_AUDIO", "voiceAudio": "LA_POARTA_LA_STEFAN_VODA_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "cor1", "name": "COR 1", "color": "#50afff"}, {"id": "cor2", "name": "COR 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"cor1": "La poartă la Ștefan Vodă", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "Boierii s-au strâns la vorbă", "cor": null, "seconds": 3.2}, {"cor1": "Dar vorba de cine este?", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "De Iisus născut în iesle", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Iară Ștefan, Domn cel sfânt", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "De la rugă auzind", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Pe boierii cum vorbeau", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "Și pe Domnul proslăveau", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": "El pe dată s-a plecat", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "Cu boierii s-a-nchinat", "cor": null, "seconds": 3.2}, {"cor1": "Și cu glasul de supus", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "A slăvit pe Domn Iisus", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "La poartă la Ștefan Vodă", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "Boierii s-au strâns la vorbă", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Dar vorba de cine este?", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "De Iisus născut în iesle", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": "Iară Ștefan, Domn cel sfânt", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "De la rugă auzind", "cor": null, "seconds": 3.2}, {"cor1": "Pe boierii cum vorbeau", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "Și pe Domnul proslăveau", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "El pe dată s-a plecat", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "Cu boierii s-a-nchinat", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Și cu glasul de supus", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "A slăvit pe Domn Iisus", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": "La poartă la Ștefan Vodă", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "Boierii s-au strâns la vorbă", "cor": null, "seconds": 3.2}, {"cor1": "Dar vorba de cine este?", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "De Iisus născut în iesle", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Iară Ștefan, Domn cel sfânt", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "De la rugă auzind", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": "Pe boierii cum vorbeau", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": "Și pe Domnul proslăveau", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": "El pe dată s-a plecat", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "Cu boierii s-a-nchinat", "cor": null, "seconds": 3.2}, {"cor1": "Și cu glasul de supus", "cor2": null, "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": "Lerului, Domnului", "seconds": 3.2}, {"cor1": null, "cor2": "A slăvit pe Domn Iisus", "cor": null, "seconds": 3.2}, {"cor1": null, "cor2": null, "cor": null, "seconds": 3.82}]};
const SAMPLE65 = {"name": "We Wish You a Merry Christmas", "prepSeconds": 9.3, "defaultLineSeconds": 2.87, "audio": "WE_WISH_YOU_AUDIO", "voiceAudio": "WE_WISH_YOU_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "cor1", "name": "COR 1", "color": "#50afff"}, {"id": "cor2", "name": "COR 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"cor1": "We wish you a Merry Christmas", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "We wish you a Merry Christmas", "cor": null, "seconds": 2.87}, {"cor1": "We wish you a Merry Christmas", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "And a Happy New Year!", "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "Good tidings we bring to you and your kin", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "And a Happy New Year!", "seconds": 2.87}, {"cor1": null, "cor2": "Oh, bring us some figgy pudding", "cor": null, "seconds": 2.87}, {"cor1": "Oh, bring us some figgy pudding", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "Oh, bring us some figgy pudding", "cor": null, "seconds": 2.87}, {"cor1": "And bring it right here!", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "Good tidings we bring to you and your kin", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "And a Happy New Year!", "seconds": 2.87}, {"cor1": "We won't go until we get some", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "We won't go until we get some", "cor": null, "seconds": 2.87}, {"cor1": "We won't go until we get some", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "So bring it right here!", "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "Good tidings we bring to you and your kin", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "And a Happy New Year!", "seconds": 2.87}, {"cor1": null, "cor2": "We all like our figgy pudding", "cor": null, "seconds": 2.87}, {"cor1": "We all like our figgy pudding", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": "We all like our figgy pudding", "cor": null, "seconds": 2.87}, {"cor1": "With all its good cheer!", "cor2": null, "cor": null, "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "Good tidings we bring to you and your kin", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "And a Happy New Year!", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "We wish you a Merry Christmas", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": "And a Happy New Year!", "seconds": 2.87}, {"cor1": null, "cor2": null, "cor": null, "seconds": 5.11}]};
const SAMPLE66 = {"name": "Carol of the Bells", "prepSeconds": 14.0, "defaultLineSeconds": 1.68, "audio": "CAROL_OF_THE_BELLS_AUDIO", "voiceAudio": "CAROL_OF_THE_BELLS_VOICE_AUDIO", "voiceDefault": true, "tracks": [{"id": "cor1", "name": "COR 1", "color": "#50afff"}, {"id": "cor2", "name": "COR 2", "color": "#ff6eaf"}, {"id": "cor", "name": "COR", "color": "#ffc857"}], "rows": [{"cor1": "Hark! How the bells,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Sweet silver bells,", "cor": null, "seconds": 1.68}, {"cor1": "All seem to say,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Throw cares away.", "cor": null, "seconds": 1.68}, {"cor1": "Christmas is here,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Bringing good cheer,", "cor": null, "seconds": 1.68}, {"cor1": "To young and old,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Meek and the bold.", "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": null, "cor2": "That is their song,", "cor": null, "seconds": 1.68}, {"cor1": "With joyful ring,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "All caroling.", "cor": null, "seconds": 1.68}, {"cor1": "One seems to hear,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Words of good cheer,", "cor": null, "seconds": 1.68}, {"cor1": "From ev'rywhere,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Filling the air.", "cor": null, "seconds": 1.68}, {"cor1": "O, how they pound,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Raising the sound,", "cor": null, "seconds": 1.68}, {"cor1": "O'er hill and dale,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Telling their tale.", "cor": null, "seconds": 1.68}, {"cor1": "Oh, how happy are their tones!", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Gayly they ring,", "cor": null, "seconds": 1.68}, {"cor1": "While people sing,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Songs of good cheer,", "cor": null, "seconds": 1.68}, {"cor1": "Christmas is here!", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Merry, merry, merry, merry Christmas,", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong, ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Merry, merry, merry, merry Christmas!", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong, ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": null, "cor2": "On, on they send,", "cor": null, "seconds": 1.68}, {"cor1": "On without end,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Their joyful tone,", "cor": null, "seconds": 1.68}, {"cor1": "To ev'ry home.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Hark! How the bells,", "cor": null, "seconds": 1.68}, {"cor1": "Sweet silver bells,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "All seem to say,", "cor": null, "seconds": 1.68}, {"cor1": "Throw cares away.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Christmas is here,", "cor": null, "seconds": 1.68}, {"cor1": "Bringing good cheer,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "To young and old,", "cor": null, "seconds": 1.68}, {"cor1": "Meek and the bold.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": "That is their song,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "With joyful ring,", "cor": null, "seconds": 1.68}, {"cor1": "All caroling.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "One seems to hear,", "cor": null, "seconds": 1.68}, {"cor1": "Words of good cheer,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "From ev'rywhere,", "cor": null, "seconds": 1.68}, {"cor1": "Filling the air.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "O, how they pound,", "cor": null, "seconds": 1.68}, {"cor1": "Raising the sound,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "O'er hill and dale,", "cor": null, "seconds": 1.68}, {"cor1": "Telling their tale.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": null, "cor2": "On, on they send,", "cor": null, "seconds": 1.68}, {"cor1": "On without end,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Their joyful tone,", "cor": null, "seconds": 1.68}, {"cor1": "To ev'ry home.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Hark! How the bells,", "cor": null, "seconds": 1.68}, {"cor1": "Sweet silver bells,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "All seem to say,", "cor": null, "seconds": 1.68}, {"cor1": "Throw cares away.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Christmas is here,", "cor": null, "seconds": 1.68}, {"cor1": "Bringing good cheer,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "To young and old,", "cor": null, "seconds": 1.68}, {"cor1": "Meek and the bold.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ding, dong, ding, dong,", "seconds": 1.68}, {"cor1": "That is their song,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "With joyful ring,", "cor": null, "seconds": 1.68}, {"cor1": "All caroling.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "One seems to hear,", "cor": null, "seconds": 1.68}, {"cor1": "Words of good cheer,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "From ev'rywhere,", "cor": null, "seconds": 1.68}, {"cor1": "Filling the air.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "O, how they pound,", "cor": null, "seconds": 1.68}, {"cor1": "Raising the sound,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "O'er hill and dale,", "cor": null, "seconds": 1.68}, {"cor1": "Telling their tale.", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Oh, how happy are their tones!", "cor": null, "seconds": 1.68}, {"cor1": "Gayly they ring,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "While people sing,", "cor": null, "seconds": 1.68}, {"cor1": "Songs of good cheer,", "cor2": null, "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": "Christmas is here!", "cor": null, "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ringing, ringing,", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Ringing, ringing,", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Bringing Christmas joy!", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Christmas joy!", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": "Christmas joy!", "seconds": 1.68}, {"cor1": null, "cor2": null, "cor": null, "seconds": 20.13}]};
const SAMPLES = [SAMPLE, SAMPLE2, SAMPLE3, SAMPLE4, SAMPLE5, SAMPLE6, SAMPLE7, SAMPLE8, SAMPLE9, SAMPLE10, SAMPLE11, SAMPLE12, SAMPLE13, SAMPLE14, SAMPLE15, SAMPLE16, SAMPLE17, SAMPLE18, SAMPLE19, SAMPLE20, SAMPLE21, SAMPLE22, SAMPLE23, SAMPLE24, SAMPLE25, SAMPLE26, SAMPLE27, SAMPLE28, SAMPLE29, SAMPLE30, SAMPLE31, SAMPLE32, SAMPLE33, SAMPLE34, SAMPLE35, SAMPLE36, SAMPLE37, SAMPLE38, SAMPLE39, SAMPLE40, SAMPLE41, SAMPLE42, SAMPLE43, SAMPLE44, SAMPLE45, SAMPLE46, SAMPLE47, SAMPLE48, SAMPLE49, SAMPLE50, SAMPLE51, SAMPLE52, SAMPLE53, SAMPLE54, SAMPLE55, SAMPLE56, SAMPLE57, SAMPLE58, SAMPLE59, SAMPLE60, SAMPLE61, SAMPLE62, SAMPLE63, SAMPLE64, SAMPLE65, SAMPLE66];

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
  { id: "copii", label: "Copii" },
];
const CATALOG_META = [
  { artist: "Corul de Cameră Preludiu", duration: 84.06, icon: "⭐", source: "https://www.youtube.com/watch?v=J-I8tV4XV9k", score: 3.6, quality: "cor a cappella, voce coborâtă, voce ON", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "Colind tradițional românesc", duration: 195.06, icon: "✨", source: "https://www.youtube.com/watch?v=HN5rPAxE0nY", score: 4.6, quality: "negativ cu voce slabă, calibrat", tags: ["colinde", "romaneasca", "traditional", "balade"] },
  { artist: "Corul Madrigal", duration: 56.96, icon: "🔔", source: "https://www.youtube.com/watch?v=6WYgRo8Dtvo", score: 3.6, quality: "cor a cappella, voce coborâtă, voce ON", tags: ["colinde", "romaneasca", "traditional"] },
  { artist: "Colind internațional", duration: 98.20, icon: "🛷", source: "https://www.youtube.com/watch?v=I0wt0SCc47c", score: 4.9, quality: "negativ curat", tags: ["colinde", "pop", "international", "petrecere"] },
  { artist: "Colind tradițional românesc", duration: 161.64, icon: "🌟", source: "https://www.youtube.com/watch?v=GITHbkqIxhs", score: 4, quality: "voce coborâtă, ghid", tags: ["colinde", "romaneasca", "traditional", "balade"] },
  { artist: "Wham!", duration: 278.45, icon: "💔", source: "https://www.youtube.com/watch?v=JRNs1yGfbsU", score: 5.0, quality: "karaoke oficial, negativ original", tags: ["pop", "colinde", "international", "balade"] },
  { artist: "Ștefan Hrușcă", duration: 264.01, icon: "🚪", source: "https://www.youtube.com/watch?v=3GnP2qBBGqI", score: 3.8, quality: "voce coborâtă, strofe complete, voce ON", tags: ["colinde", "romaneasca", "traditional"] },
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
  { artist: "Smiley", duration: 220.0, icon: "🏠", source: "https://www.youtube.com/watch?v=CjZjHu-CcTc", score: 4.3, quality: "negativ curat, toggle voce", tags: ["pop", "romaneasca", "balade"] },
  { artist: "Smiley", duration: 216.02, icon: "🌙", source: "https://www.youtube.com/watch?v=xrwb3fmFVaU", score: 4.0, quality: "negativ oficial, toggle voce", tags: ["pop", "romaneasca", "petrecere"] },
  { artist: "Iris", duration: 290.14, icon: "🎸", source: "https://www.youtube.com/watch?v=KOyrUJ8ymQU", score: 4.0, quality: "negativ curat, toggle voce", tags: ["rock", "romaneasca", "balade"] },
  { artist: "Iris", duration: 215.1, icon: "🌌", source: "https://www.youtube.com/watch?v=1I_lo3Sc844", score: 4.0, quality: "negativ curat, toggle voce", tags: ["rock", "romaneasca", "balade"] },
  { artist: "Cargo", duration: 303.58, icon: "🌧️", source: "https://www.youtube.com/watch?v=nJaoLGtwSnc", score: 3.8, quality: "voce coborâtă, ghid", tags: ["rock", "romaneasca", "balade"] },
  { artist: "Cargo", duration: 301.49, icon: "🧙", source: "https://www.youtube.com/watch?v=7SN4NtpLyLw", score: 4.3, quality: "negativ curat, toggle voce", tags: ["rock", "romaneasca"] },
  { artist: "Vama Veche", duration: 322.07, icon: "😴", source: "https://www.youtube.com/watch?v=UdLmfUrFUrU", score: 4.0, quality: "negativ curat, toggle voce", tags: ["rock", "romaneasca", "folk"] },
  { artist: "Phoenix", duration: 230.2, icon: "💒", source: "https://www.youtube.com/watch?v=4Hs1ByGX3sU", score: 3.5, quality: "voce coborâtă, ghid", tags: ["rock", "romaneasca", "folk", "traditional"] },
  { artist: "Compact", duration: 262.59, icon: "💭", source: "https://www.youtube.com/watch?v=Lq_8hEgS-2E", score: 3.8, quality: "voce coborâtă, ghid", tags: ["rock", "romaneasca", "balade"] },
  { artist: "Holograf", duration: 300.76, icon: "❤️", source: "https://www.youtube.com/watch?v=fHrR3VTa6pU", score: 4.0, quality: "negativ oficial, toggle voce", tags: ["pop", "romaneasca", "balade", "rock"] },
  { artist: "Direcția 5", duration: 206.52, icon: "📖", source: "https://www.youtube.com/watch?v=5TPIF6gWOR8", score: 4.3, quality: "negativ curat, toggle voce", tags: ["pop", "romaneasca", "balade", "anii-2000"] },
  { artist: "Voltaj", duration: 205.4, icon: "🎂", source: "https://www.youtube.com/watch?v=zpdigcQARnk", score: 4.0, quality: "negativ curat, toggle voce", tags: ["pop", "romaneasca", "petrecere"] },
  { artist: "Simplu", duration: 266.12, icon: "❓", source: "https://www.youtube.com/watch?v=xvp4IrsNylI", score: 4.0, quality: "voce coborâtă, ghid", tags: ["pop", "romaneasca", "anii-2000", "petrecere"] },
  { artist: "Akcent", duration: 242.23, icon: "🃏", source: "https://www.youtube.com/watch?v=qULMm4shn9o", score: 4.0, quality: "voce coborâtă, ghid", tags: ["pop", "romaneasca", "anii-2000", "petrecere"] },
  { artist: "Morandi", duration: 207.1, icon: "💘", source: "https://www.youtube.com/watch?v=nB9DbEJgiDc", score: 4.3, quality: "negativ curat, toggle voce", tags: ["pop", "romaneasca", "anii-2000", "international"] },
  { artist: "Gașca Zurli", duration: 156.9, icon: "🏡", source: "https://www.youtube.com/watch?v=Ke08aV6YpjY", score: 3.0, quality: "voce ON recomandat", tags: ["copii", "romaneasca", "petrecere"] },
  { artist: "Cântec pentru copii", duration: 180.0, icon: "🐘", source: "https://www.youtube.com/watch?v=9DjhFbIbHVM", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 86.26, icon: "🍂", source: "https://www.youtube.com/watch?v=kTojmKPZED8", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "Cântec pentru copii", duration: 92.0, icon: "🦊", source: "https://www.youtube.com/watch?v=7pRWxTstIXQ", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "Cântec pentru copii", duration: 111.0, icon: "🌉", source: "https://www.youtube.com/watch?v=ZGMDa9K7iKY", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca", "traditional"] },
  { artist: "Cântec pentru copii", duration: 114.2, icon: "🙌", source: "https://www.youtube.com/watch?v=935UBEm0gg0", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca", "petrecere"] },
  { artist: "Raluca Andrei", duration: 123.5, icon: "🐘", source: "https://www.youtube.com/watch?v=7-1NDdYE3Sw", score: 4.5, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "HeyKids", duration: 138.97, icon: "⛵", source: "https://www.youtube.com/watch?v=8HevFonn-T0", score: 4.0, quality: "voce coborâtă, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "Cântec pentru copii", duration: 72.1, icon: "🐰", source: "https://www.youtube.com/watch?v=e0m4PM1kXPw", score: 4.5, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 54.8, icon: "🐌", source: "https://www.youtube.com/watch?v=9mLeetIQ0Bw", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca", "traditional"] },
  { artist: "TraLaLa", duration: 111.0, icon: "🦆", source: "https://www.youtube.com/watch?v=5D3-bH9ufFs", score: 4.5, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 99.2, icon: "🐝", source: "https://www.youtube.com/watch?v=ftYVl4um41w", score: 3.5, quality: "voce coborâtă, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 76.0, icon: "🐶", source: "https://www.youtube.com/watch?v=ceWhcY0cHDI", score: 4.0, quality: "negativ curat, voce ON", tags: ["copii", "romaneasca"] },
  { artist: "Valahia", duration: 221.4, icon: "🍌", source: "https://www.youtube.com/watch?v=2Xg2mcW6fTY", score: 4.0, quality: "negativ curat, toggle voce", tags: ["pop", "romaneasca", "petrecere", "anii-2000"], nsfw: true },
  { artist: "Dean Martin", duration: 116.82, icon: "❄️", source: "https://www.youtube.com/watch?v=2TA3IKH8Y5c", score: 3.8, quality: "voce coborâtă, ghid", tags: ["colinde", "pop", "international", "balade"] },
  { artist: "Idina Menzel & Michael Bublé", duration: 166.25, icon: "🧣", source: "https://www.youtube.com/watch?v=TuvShrzC_wM", score: 3.8, quality: "voce coborâtă, duet EL/EA", tags: ["colinde", "pop", "international", "balade"] },
  { artist: "Colind pentru copii", duration: 74.09, icon: "❄️", source: "https://www.youtube.com/watch?v=vB8USoC0pSw", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "Paula Seling", duration: 182.09, icon: "🌟", source: "https://www.youtube.com/watch?v=wIGyE0yDpDs", score: 4.5, quality: "negativ curat, voce ghid în refren", tags: ["colinde", "romaneasca", "balade"] },
  { artist: "MIRA", duration: 205.52, icon: "🌟", source: "https://www.youtube.com/watch?v=3nn3VdPEZTU", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "Oița Mița", duration: 230.34, icon: "👼", source: "https://www.youtube.com/watch?v=g97P4arMWxU", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 98.0, icon: "⭐", source: "https://www.youtube.com/watch?v=3GpWM14m4SQ", score: 4.5, quality: "negativ curat, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "Cutiuța Muzicală", duration: 104.33, icon: "🎅", source: "https://www.youtube.com/watch?v=wrUPgmWVKwU", score: 3.9, quality: "voce coborâtă, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "TraLaLa", duration: 172.29, icon: "🎄", source: "https://www.youtube.com/watch?v=THdEfaAFyTg", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde", "copii", "romaneasca"] },
  { artist: "Frații Reuț", duration: 189.52, icon: "👑", source: "https://www.youtube.com/watch?v=fcD_aDotlj8", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde", "romaneasca"] },
  { artist: "Love to Sing", duration: 106.25, icon: "🎄", source: "https://www.youtube.com/watch?v=LJCfvFF8dhg", score: 4.5, quality: "negativ curat, voce ON", tags: ["colinde", "copii"] },
  { artist: "The Tabernacle Choir", duration: 183.65, icon: "🔔", source: "https://www.youtube.com/watch?v=k-W2Bkz_Rno", score: 3.8, quality: "voce coborâtă, voce ON", tags: ["colinde"] },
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
      if (text) text.split(/\s+/).forEach((w, wi, arr) => {
        const ws = document.createElement("span"); ws.className = "word"; ws.textContent = w;
        span.appendChild(ws); if (wi < arr.length - 1) span.appendChild(document.createTextNode(" "));
      }); else span.textContent = "—";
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
      const words = el.querySelectorAll(".word");
      words.forEach((ws, wi) => {
        const p = i < idx ? 1 : i > idx ? 0 : Math.min(1, Math.max(0, progress * words.length - wi));
        ws.style.setProperty("--p", (p * 100) + "%");
      });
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
  IATA_AUDIO: "audio-iata.js?v=68",
  JINGLE_AUDIO: "audio-jingle.js?v=34",
  STEAUA_AUDIO: "audio-steaua.js?v=35",
  LAST_CHRISTMAS_AUDIO: "audio-last-christmas.js?v=37",
  DESCHIDE_USA_AUDIO: "audio-deschide-usa.js?v=68",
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
  SMILEY_ACASA_AUDIO: "audio-smiley-acasa.js?v=54",
  SMILEY_ACASA_VOICE_AUDIO: "audio-smiley-acasa-voice.js?v=54",
  SMILEY_DE_UNDE_VII_AUDIO: "audio-smiley-de-unde-vii.js?v=54",
  SMILEY_DE_UNDE_VII_VOICE_AUDIO: "audio-smiley-de-unde-vii-voice.js?v=54",
  IRIS_BABY_AUDIO: "audio-iris-baby.js?v=54",
  IRIS_BABY_VOICE_AUDIO: "audio-iris-baby-voice.js?v=54",
  IRIS_SOMN_BIZAR_AUDIO: "audio-iris-somn-bizar.js?v=54",
  IRIS_SOMN_BIZAR_VOICE_AUDIO: "audio-iris-somn-bizar-voice.js?v=54",
  CARGO_PLOAIA_AUDIO: "audio-cargo-ploaia.js?v=54",
  CARGO_PLOAIA_VOICE_AUDIO: "audio-cargo-ploaia-voice.js?v=54",
  CARGO_ZIUA_AUDIO: "audio-cargo-ziua-vrajitoarelor.js?v=54",
  CARGO_ZIUA_VOICE_AUDIO: "audio-cargo-ziua-vrajitoarelor-voice.js?v=54",
  VAMA_CHEF_AUDIO: "audio-vama-chef.js?v=54",
  VAMA_CHEF_VOICE_AUDIO: "audio-vama-chef-voice.js?v=54",
  PHOENIX_NUNTA_AUDIO: "audio-phoenix-nunta.js?v=54",
  PHOENIX_NUNTA_VOICE_AUDIO: "audio-phoenix-nunta-voice.js?v=54",
  COMPACT_FATA_AUDIO: "audio-compact-fata.js?v=54",
  COMPACT_FATA_VOICE_AUDIO: "audio-compact-fata-voice.js?v=54",
  HOLOGRAF_DRAGOSTEA_AUDIO: "audio-holograf-dragostea.js?v=54",
  HOLOGRAF_DRAGOSTEA_VOICE_AUDIO: "audio-holograf-dragostea-voice.js?v=54",
  POVESTEA_NOASTRA_AUDIO: "audio-povestea-noastra.js?v=54",
  POVESTEA_NOASTRA_VOICE_AUDIO: "audio-povestea-noastra-voice.js?v=54",
  VOLTAJ_20_AUDIO: "audio-voltaj-20.js?v=54",
  VOLTAJ_20_VOICE_AUDIO: "audio-voltaj-20-voice.js?v=54",
  OARE_STII_AUDIO: "audio-oare-stii.js?v=54",
  OARE_STII_VOICE_AUDIO: "audio-oare-stii-voice.js?v=54",
  JOKERO_AUDIO: "audio-jokero.js?v=54",
  JOKERO_VOICE_AUDIO: "audio-jokero-voice.js?v=54",
  LOVE_ME_AUDIO: "audio-love-me.js?v=54",
  LOVE_ME_VOICE_AUDIO: "audio-love-me-voice.js?v=54",
  AM_O_CASUTA_MICA_AUDIO: "audio-am-o-casuta-mica.js?v=54",
  AM_O_CASUTA_MICA_VOICE_AUDIO: "audio-am-o-casuta-mica-voice.js?v=54",
  UN_ELEFANT_SE_LEGANA_AUDIO: "audio-un-elefant-se-legana.js?v=54",
  UN_ELEFANT_SE_LEGANA_VOICE_AUDIO: "audio-un-elefant-se-legana-voice.js?v=54",
  BATE_VANTUL_FRUNZELE_AUDIO: "audio-bate-vantul-frunzele.js?v=54",
  BATE_VANTUL_FRUNZELE_VOICE_AUDIO: "audio-bate-vantul-frunzele-voice.js?v=54",
  VULPE_TU_MI_AI_FURAT_GASCA_AUDIO: "audio-vulpe-tu-mi-ai-furat-gasca.js?v=54",
  VULPE_TU_MI_AI_FURAT_GASCA_VOICE_AUDIO: "audio-vulpe-tu-mi-ai-furat-gasca-voice.js?v=54",
  PODUL_DE_PIATRA_AUDIO: "audio-podul-de-piatra.js?v=54",
  PODUL_DE_PIATRA_VOICE_AUDIO: "audio-podul-de-piatra-voice.js?v=54",
  ARAM_SAM_SAM_VOICE_AUDIO: "audio-aram-sam-sam-voice.js?v=55",
  ARAM_SAM_SAM_AUDIO: "audio-aram-sam-sam.js?v=55",
  ELEFANTUL_CICI_VOICE_AUDIO: "audio-elefantul-cici-voice.js?v=55",
  ELEFANTUL_CICI_AUDIO: "audio-elefantul-cici.js?v=55",
  O_BARCUTA_VOICE_AUDIO: "audio-o-barcuta-voice.js?v=55",
  O_BARCUTA_AUDIO: "audio-o-barcuta.js?v=55",
  IEPURAS_COCONAS_VOICE_AUDIO: "audio-iepuras-coconas-voice.js?v=55",
  IEPURAS_COCONAS_AUDIO: "audio-iepuras-coconas.js?v=55",
  MELC_CODO_VOICE_AUDIO: "audio-melc-melc-codobelc-voice.js?v=55",
  MELC_CODO_AUDIO: "audio-melc-melc-codobelc.js?v=55",
  RATUSTELE_VOICE_AUDIO: "audio-ratustele-mele-voice.js?v=55",
  RATUSTELE_AUDIO: "audio-ratustele-mele.js?v=55",
  ALBINUTA_VOICE_AUDIO: "audio-albinuta-mea-voice.js?v=55",
  ALBINUTA_AUDIO: "audio-albinuta-mea.js?v=55",
  AZI_GRIVEI_E_MANIOS_VOICE_AUDIO: "audio-azi-grivei-e-manios-voice.js?v=55",
  AZI_GRIVEI_E_MANIOS_AUDIO: "audio-azi-grivei-e-manios.js?v=55",
  VALAHIA_BANANA_VOICE_AUDIO: "audio-valahia-banana-voice.js?v=55",
  VALAHIA_BANANA_AUDIO: "audio-valahia-banana.js?v=55",
  TREI_SE_VOICE_AUDIO: "audio-3-sud-est-voice.js?v=56",
  BUG_MAFIA_VOICE_AUDIO: "audio-bug-mafia-voice.js?v=56",
  DOGS_VOICE_AUDIO: "audio-dogs-voice.js?v=56",
  FELIZ_NAVIDAD_VOICE_AUDIO: "audio-feliz-navidad-voice.js?v=56",
  JINGLE_VOICE_AUDIO: "audio-jingle-bells-voice.js?v=56",
  LAST_CHRISTMAS_VOICE_AUDIO: "audio-last-christmas-voice.js?v=56",
  LERUI_LER_VOICE_AUDIO: "audio-leru-i-ler-voice.js?v=56",
  MOS_CRACIUN_VOICE_AUDIO: "audio-mos-craciun-voice.js?v=56",
  OZONE_VOICE_AUDIO: "audio-o-zone-voice.js?v=56",
  ROOF_VOICE_AUDIO: "audio-roof-voice.js?v=56",
  YMCA_VOICE_AUDIO: "audio-ymca-voice.js?v=56",
  LET_IT_SNOW_VOICE_AUDIO: "audio-let-it-snow-voice.js?v=57",
  LET_IT_SNOW_AUDIO: "audio-let-it-snow.js?v=57",
  BABY_COLD_VOICE_AUDIO: "audio-baby-its-cold-outside-voice.js?v=57",
  BABY_COLD_AUDIO: "audio-baby-its-cold-outside.js?v=57",
  FULGI_DE_NEA_VOICE_AUDIO: "audio-fulgi-de-nea-voice.js?v=58",
  FULGI_DE_NEA_AUDIO: "audio-fulgi-de-nea.js?v=58",
  CERUL_SI_PAMANTUL_VOICE_AUDIO: "audio-cerul-si-pamantul-voice.js?v=60",
  CERUL_SI_PAMANTUL_AUDIO: "audio-cerul-si-pamantul.js?v=60",
  SUS_LA_POARTA_VOICE_AUDIO: "audio-sus-la-poarta-raiului-voice.js?v=60",
  SUS_LA_POARTA_AUDIO: "audio-sus-la-poarta-raiului.js?v=60",
  INGERI_MII_VOICE_AUDIO: "audio-ingeri-mii-voice.js?v=60",
  INGERI_MII_AUDIO: "audio-ingeri-mii.js?v=60",
  ASTAZI_S_A_NASCUT_HRISTOS_VOICE_AUDIO: "audio-astazi-s-a-nascut-hristos-voice.js?v=60",
  ASTAZI_S_A_NASCUT_HRISTOS_AUDIO: "audio-astazi-s-a-nascut-hristos.js?v=60",
  BUNA_DIMINEATA_LA_MOS_AJUN_VOICE_AUDIO: "audio-buna-dimineata-la-mos-ajun-voice.js?v=60",
  BUNA_DIMINEATA_LA_MOS_AJUN_AUDIO: "audio-buna-dimineata-la-mos-ajun.js?v=60",
  COLIND_ALTFEL_VOICE_AUDIO: "audio-colind-altfel-voice.js?v=64",
  COLIND_ALTFEL_AUDIO: "audio-colind-altfel.js?v=64",
  LA_POARTA_LA_STEFAN_VODA_VOICE_AUDIO: "audio-la-poarta-la-stefan-voda-voice.js?v=66",
  LA_POARTA_LA_STEFAN_VODA_AUDIO: "audio-la-poarta-la-stefan-voda.js?v=66",
  CAROL_OF_THE_BELLS_VOICE_AUDIO: "audio-carol-of-the-bells-voice.js?v=67",
  CAROL_OF_THE_BELLS_AUDIO: "audio-carol-of-the-bells.js?v=67",
  WE_WISH_YOU_VOICE_AUDIO: "audio-we-wish-you-a-merry-christmas-voice.js?v=67",
  WE_WISH_YOU_AUDIO: "audio-we-wish-you-a-merry-christmas.js?v=67",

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
let wakeLock = null;
async function keepScreenAwake() {
  try { if ("wakeLock" in navigator && document.visibilityState === "visible") wakeLock = await navigator.wakeLock.request("screen"); } catch {}
}
function releaseScreen() { try { wakeLock && wakeLock.release(); } catch {} wakeLock = null; }
document.addEventListener("visibilitychange", () => { if (state === "playing") keepScreenAwake(); });
async function play() {
  keepScreenAwake();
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
  releaseScreen();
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
const catalogSort = $("catalog-sort"), btnMore = $("btn-more");
let catalogLimit = 12;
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
  if (source) { sourceLink.href = source; const sp = sourceLink.querySelector("span"); if (sp) sp.textContent = "Sursa: " + (CATALOG_META[index]?.artist || "YouTube");
    const th=document.getElementById("source-thumb"); const vid=source.match(/[?&]v=([\w-]{6,})/)?.[1];
    if(th){ th.src=vid?"https://i.ytimg.com/vi/"+vid+"/hqdefault.jpg":""; th.hidden=!vid; } }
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
  all.addEventListener("click", () => { selectedTags.clear(); catalogLimit = 12; renderTagFilters(); renderCatalog(); });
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
  const sortMode = catalogSort?.value ?? "score";
  if (sortMode === "score") visible.sort((a, b) => CATALOG_META[b].score - CATALOG_META[a].score || a - b);
  else if (sortMode === "new") visible.sort((a, b) => b - a);
  else if (sortMode === "az") visible.sort((a, b) => SAMPLES[a].name.localeCompare(SAMPLES[b].name, "ro"));
  else if (sortMode === "duration") visible.sort((a, b) => CATALOG_META[a].duration - CATALOG_META[b].duration);
  catalogCount.textContent = visible.length === 1
    ? "1 melodie"
    : visible.length + " melodii";
  catalogEmpty.hidden = visible.length !== 0;

  for (const index of visible.slice(0, catalogLimit)) {
    const sample = SAMPLES[index], meta = CATALOG_META[index];
    const locked = Boolean(meta.nsfw && !unlocked);
    const card = el("button", "song-card" + (locked ? " locked" : ""));
    card.type = "button";
    card.setAttribute("aria-label", (locked ? "Melodie 18+ blocată: " : "Deschide melodia: ") + sample.name);

    const top = el("div", "song-card-top");
    top.append(el("span", "song-icon", meta.icon), el("span", "song-duration", formatTime(meta.duration)));
    card.appendChild(top);
    if (meta.nsfw) card.appendChild(el("span", "nsfw-badge", "🔞"));
    const vid = (meta.source || "").match(/[?&]v=([\w-]{6,})/)?.[1];
    if (vid) { const th = el("img", "song-thumb"); th.src = "https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg"; th.alt = ""; th.loading = "lazy"; card.appendChild(th); }
    card.append(el("h3", null, sample.name), el("p", "song-artist", meta.artist));
    const hard = /carol of the bells|bohemian|b\.u\.g|roof|dogs|dragostea|jokero|love me|baby it/i.test(sample.name + meta.artist);
    const easy = meta.tags.includes("copii") || /jingle|feliz|ymca|haaland|dai dai/i.test(sample.name);
    const diff = hard ? ["🔴 Greu", "diff-hard"] : easy ? ["🟢 Ușor", "diff-easy"] : ["🟡 Mediu", "diff-mid"];
    card.appendChild(el("p", "song-diff " + diff[1], diff[0]));
    if (sample.voiceAudio) card.appendChild(el("p", "voice-badge", "🎤 Voce ON/OFF"));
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
  btnMore.hidden = visible.length <= catalogLimit;
  if (!btnMore.hidden) btnMore.textContent = "Arată mai multe (" + (visible.length - catalogLimit) + " rămase)";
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
catalogSearch.addEventListener("input", () => { catalogLimit = 12; renderCatalog(); });
catalogSort.addEventListener("change", () => { catalogLimit = 12; renderCatalog(); });
document.querySelectorAll(".vibe").forEach((b) => b.addEventListener("click", () => {
  selectedTags.clear(); selectedTags.add(b.dataset.vibe); catalogLimit = 12;
  renderTagFilters(); renderCatalog();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
}));
const applyTheme=(t)=>{document.documentElement.dataset.theme=t;try{localStorage.setItem("karaoke-theme",t)}catch(e){}
 const sel=document.getElementById("theme-select"); if(sel) sel.value=t;};
applyTheme((()=>{try{return localStorage.getItem("karaoke-theme")||"dark"}catch(e){return "dark"}})());
document.getElementById("theme-select")?.addEventListener("change",(e)=>applyTheme(e.target.value));
btnMore.addEventListener("click", () => { catalogLimit += 24; renderCatalog(); });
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
