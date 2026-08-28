export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  facts: string[];
  category: 'mountain' | 'ocean' | 'desert' | 'city' | 'river' | 'landmark';
  panoramaUrl?: string;
}

export const LOCATIONS: Location[] = [
  {
    id: 'tajmahal',
    name: 'Taj Mahal',
    lat: 27.1751,
    lng: 78.0421,
    category: 'landmark',
    facts: [
      'Built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal.',
      'Construction took approximately 22 years (1632–1653).',
      'Over 20,000 artisans from across Asia worked on it.',
      'UNESCO World Heritage Site since 1983.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Taj_Mahal%2C_Agra%2C_India_edit3.jpg/2560px-Taj_Mahal%2C_Agra%2C_India_edit3.jpg',
  },
  {
    id: 'everest',
    name: 'Mount Everest',
    lat: 27.9881,
    lng: 86.9250,
    category: 'mountain',
    facts: [
      'Highest peak on Earth at 8,849 meters.',
      'Located on the Nepal–Tibet border.',
      'First summited by Tenzing Norgay and Edmund Hillary in 1953.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg',
  },
  {
    id: 'grandcanyon',
    name: 'Grand Canyon',
    lat: 36.1069,
    lng: -112.1129,
    category: 'landmark',
    facts: [
      '446 km long, up to 29 km wide, over 1.8 km deep.',
      'Carved by the Colorado River over 5–6 million years.',
      'Exposes nearly 2 billion years of geological history.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Grand_Canyon_view_from_Pima_Point_2010.jpg',
  },
  {
    id: 'sahara',
    name: 'Sahara Desert',
    lat: 23.4162,
    lng: 25.6628,
    category: 'desert',
    facts: [
      'Largest hot desert on Earth.',
      'Temperature can reach 58°C on the surface.',
      'Was green and lush around 10,000 years ago.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Sahara_des_Pyramides.jpg',
  },
  {
    id: 'amazon',
    name: 'Amazon Rainforest',
    lat: -3.4653,
    lng: -62.2159,
    category: 'river',
    facts: [
      'Covers 5.5 million km² across 9 countries.',
      'Home to 10% of all species on Earth.',
      'Produces 20% of the world\'s oxygen.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Sao_Gabriel_z.jpg',
  },
  {
    id: 'timessquare',
    name: 'Times Square',
    lat: 40.7580,
    lng: -73.9855,
    category: 'landmark',
    facts: [
      'Known as "The Crossroads of the World".',
      'Over 50 million visitors per year.',
      'Home to the famous New Year\'s Eve ball drop since 1907.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/1280px-New_york_times_square-terabass.jpg',
  },
  {
    id: 'hoboken',
    name: 'Hoboken Riverside Park',
    lat: 40.7440,
    lng: -74.0082,
    category: 'city',
    facts: [
      'Sits along the Hudson River with stunning Manhattan views.',
      'Located in Hoboken, New Jersey directly across from NYC.',
      'One of the best spots to see the New York City skyline.',
    ],
    panoramaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Southwest_corner_of_Central_Park%2C_looking_east%2C_NYC.jpg/1280px-Southwest_corner_of_Central_Park%2C_looking_east%2C_NYC.jpg',
  },
];