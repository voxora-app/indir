/* Prepared collection: each drawing is selected and painted individually. */
const MINIKLER_TEMPLATES = [
  {
    "id": "minik-01",
    "name": "Minik Kedi",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      12,
      192,
      246
    ]
  },
  {
    "id": "minik-02",
    "name": "Sevimli Köpek",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      12,
      193,
      246
    ]
  },
  {
    "id": "minik-03",
    "name": "Havuçlu Tavşan",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      12,
      192,
      246
    ]
  },
  {
    "id": "minik-04",
    "name": "Yavru Fil",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      12,
      193,
      246
    ]
  },
  {
    "id": "minik-05",
    "name": "Kalpli Ayıcık",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      12,
      192,
      246
    ]
  },
  {
    "id": "minik-06",
    "name": "Gülen Güneş",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      268,
      192,
      222
    ]
  },
  {
    "id": "minik-07",
    "name": "Yağmur Bulutu",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      268,
      193,
      222
    ]
  },
  {
    "id": "minik-08",
    "name": "Gökkuşağı",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      268,
      192,
      222
    ]
  },
  {
    "id": "minik-09",
    "name": "Uykucu Ay",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      268,
      193,
      222
    ]
  },
  {
    "id": "minik-10",
    "name": "Neşeli Yıldız",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      268,
      192,
      222
    ]
  },
  {
    "id": "minik-11",
    "name": "Kelebek",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      500,
      192,
      226
    ]
  },
  {
    "id": "minik-12",
    "name": "Uğur Böceği",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      500,
      193,
      226
    ]
  },
  {
    "id": "minik-13",
    "name": "Bal Arısı",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      500,
      192,
      226
    ]
  },
  {
    "id": "minik-14",
    "name": "Salyangoz",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      500,
      193,
      226
    ]
  },
  {
    "id": "minik-15",
    "name": "Kaplumbağa",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      500,
      192,
      226
    ]
  },
  {
    "id": "minik-16",
    "name": "Tatlı Elma",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      736,
      192,
      240
    ]
  },
  {
    "id": "minik-17",
    "name": "Çilek",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      736,
      193,
      240
    ]
  },
  {
    "id": "minik-18",
    "name": "Armut",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      736,
      192,
      240
    ]
  },
  {
    "id": "minik-19",
    "name": "Dondurma",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      736,
      193,
      240
    ]
  },
  {
    "id": "minik-20",
    "name": "Minik Kek",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      736,
      192,
      240
    ]
  },
  {
    "id": "minik-21",
    "name": "Sevimli Araba",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      986,
      192,
      243
    ]
  },
  {
    "id": "minik-22",
    "name": "Uzay Roketi",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      986,
      193,
      243
    ]
  },
  {
    "id": "minik-23",
    "name": "Yelkenli Tekne",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      986,
      192,
      243
    ]
  },
  {
    "id": "minik-24",
    "name": "Neşeli Tren",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      986,
      193,
      243
    ]
  },
  {
    "id": "minik-25",
    "name": "Uçan Balon",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      986,
      192,
      243
    ]
  },
  {
    "id": "minik-26",
    "name": "Yavru Dinozor",
    "src": "templates/minikler-30.png",
    "crop": [
      11,
      1239,
      192,
      280
    ]
  },
  {
    "id": "minik-27",
    "name": "Ördek Yavrusu",
    "src": "templates/minikler-30.png",
    "crop": [
      213,
      1239,
      193,
      280
    ]
  },
  {
    "id": "minik-28",
    "name": "Penguen",
    "src": "templates/minikler-30.png",
    "crop": [
      416,
      1239,
      192,
      280
    ]
  },
  {
    "id": "minik-29",
    "name": "Minik Balık",
    "src": "templates/minikler-30.png",
    "crop": [
      618,
      1239,
      193,
      280
    ]
  },
  {
    "id": "minik-30",
    "name": "Mantar Ev",
    "src": "templates/minikler-30.png",
    "crop": [
      821,
      1239,
      192,
      280
    ]
  }
];
TEMPLATES.unshift(...MINIKLER_TEMPLATES);

window.addEventListener('load',()=>{if(new URLSearchParams(location.search).has('resimler'))requestAnimationFrame(()=>document.querySelector('[data-draw-templates]')?.click());});
