export const marqueeWords = [
  'Orange City',
  'Zero Mile',
  'Tiger Capital',
  'Saoji',
  'Tarri Poha',
  'Futala Lake',
  'Deekshabhoomi',
]

export type Category = 'Heritage' | 'Nature' | 'Spiritual' | 'Lakes'

export interface Place {
  id: string
  name: string
  category: Category
  desc: string
  bestTime: string
  img: string
  alt: string
  tag?: string
}

export const places: Place[] = [
  {
    id: 'zero-mile',
    name: 'Zero Mile Stone',
    category: 'Heritage',
    desc: "A British-era sandstone pillar that put Nagpur on the map as the centre of colonial India — the city's most famous address.",
    bestTime: 'Evening',
    img: 'https://images.pexels.com/photos/32476180/pexels-photo-32476180.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Historic stone architecture under a warm evening sky',
  },
  {
    id: 'deekshabhoomi',
    name: 'Deekshabhoomi',
    category: 'Spiritual',
    desc: 'The sacred stupa where Dr. B. R. Ambedkar embraced Buddhism along with lakhs of followers in 1956 — one of the largest Buddhist centres in India.',
    bestTime: 'Early morning',
    img: 'https://images.pexels.com/photos/6650454/pexels-photo-6650454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A peaceful white stupa rising against the sky',
  },
  {
    id: 'futala',
    name: 'Futala Lake',
    category: 'Lakes',
    desc: "Nagpur's favourite sunset hangout — a wide glowing lake lined with twinkling lights, street snacks and a cool evening breeze.",
    bestTime: 'Sunset',
    img: 'https://images.pexels.com/photos/39059204/pexels-photo-39059204.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A glowing orange sunset over a calm lake',
  },
  {
    id: 'ambazari',
    name: 'Ambazari Lake',
    category: 'Lakes',
    desc: 'The largest lake in the city, wrapped in a leafy garden with boating and walking tracks — a green lung beside the university.',
    bestTime: 'Morning',
    img: 'https://images.pexels.com/photos/5715120/pexels-photo-5715120.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A calm lake at dusk with a person silhouetted against the sky',
  },
  {
    id: 'sitabuldi',
    name: 'Sitabuldi Fort',
    category: 'Heritage',
    desc: 'A 19th-century fort on twin hills in the heart of the city, guarding Sitabuldi since the Battle of Nagpur in 1817.',
    bestTime: 'Afternoon',
    img: 'https://images.pexels.com/photos/33797752/pexels-photo-33797752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Historic fort walls with traditional Indian architecture',
  },
  {
    id: 'tadoba',
    name: 'Tadoba-Andhari',
    category: 'Nature',
    desc: "Maharashtra's oldest and largest national park, a day trip from the city — one of the best places in India to meet wild tigers.",
    bestTime: 'Full day',
    tag: 'Day trip',
    img: 'https://images.pexels.com/photos/36530920/pexels-photo-36530920.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A Bengal tiger walking along a forest path',
  },
]

export interface Dish {
  id: string
  name: string
  desc: string
  heat: 'Mild' | 'Medium' | 'Fire'
  img: string
  alt: string
}

export const dishes: Dish[] = [
  {
    id: 'saoji',
    name: 'Saoji Curry',
    heat: 'Fire',
    desc: "Nagpur's legendary warrior-community curry — a fiery dark gravy loaded with roasted spices that hits you twice: once on the nose, once in the heart.",
    img: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A rich Indian curry garnished with coriander served with naan',
  },
  {
    id: 'tarri-poha',
    name: 'Tarri Poha',
    heat: 'Medium',
    desc: "The city's official breakfast: soft flattened rice topped with farsan, lemon and onion, served with spicy tarri gravy to dunk or drench. Best eaten standing at a cart near you.",
    img: 'https://images.pexels.com/photos/20408460/pexels-photo-20408460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A vibrant serving of poha with fresh toppings',
  },
  {
    id: 'orange-barfi',
    name: 'Orange Barfi',
    heat: 'Mild',
    desc: "Nagpur's signature sweet — silky milk barfi flavoured with the city's own juicy oranges. Citrus on the outside, celebration on the inside.",
    img: 'https://images.pexels.com/photos/14774070/pexels-photo-14774070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright orange Indian sweets arranged on a plate',
  },
  {
    id: 'patodi-rassa',
    name: 'Patodi Rassa',
    heat: 'Fire',
    desc: 'Spicy gram-flour cakes simmered in a blazing red rassa — a Marathi classic that Nagpur does better than anyone. Warning: the last spoonful always wins.',
    img: 'https://images.pexels.com/photos/26244108/pexels-photo-26244108.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A steaming bowl of spicy Indian street food',
  },
  {
    id: 'dahi-misal',
    name: 'Dahi Misal',
    heat: 'Medium',
    desc: 'Crunchy farsan, sprouted matki usal and a generous waterfall of chilled dahi — misal with the heat turned down and the comfort turned up.',
    img: 'https://images.pexels.com/photos/166654/pexels-photo-166654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'A flavourful Indian dish served with soft bread rolls',
  },
]

export type Mood = 'spicy' | 'sweet' | 'light'
export type TimeOfDay = 'morning' | 'afternoon' | 'evening'

export const pickerMap: Record<Mood, Record<TimeOfDay, string>> = {
  spicy: { morning: 'tarri-poha', afternoon: 'patodi-rassa', evening: 'saoji' },
  sweet: { morning: 'orange-barfi', afternoon: 'orange-barfi', evening: 'orange-barfi' },
  light: { morning: 'tarri-poha', afternoon: 'dahi-misal', evening: 'dahi-misal' },
}

export interface QuizQ {
  q: string
  options: string[]
  answer: number
}

export const quiz: QuizQ[] = [
  {
    q: 'Nagpur is famous all over India by which fruity nickname?',
    options: ['The Orange City', 'The Mango City', 'The Banana City', 'The Grape City'],
    answer: 0,
  },
  {
    q: 'The Zero Mile Stone is special because...',
    options: [
      'It is the tallest pillar in India',
      'It marks the point treated as the centre of India',
      'It is the oldest fort in Maharashtra',
      'It marks where oranges were first grown',
    ],
    answer: 1,
  },
  {
    q: 'Why is Nagpur called the "Tiger Capital of India"?',
    options: [
      'Tigers roam the city streets',
      'It is a gateway to famous tiger reserves like Tadoba',
      'The city mascot is a tiger',
      'Tigers were first named here',
    ],
    answer: 1,
  },
  {
    q: 'Deekshabhoomi is sacred because Dr. B. R. Ambedkar...',
    options: [
      'Was born there',
      'Planted its first orange tree',
      'Embraced Buddhism there in 1956 with lakhs of followers',
      'Wrote the Constitution sitting there',
    ],
    answer: 2,
  },
  {
    q: 'Tarri Poha is...',
    options: [
      'Sweet rice cooked in milk',
      'Soft poha served with a spicy tarri gravy',
      'A type of orange candy',
      'Fried dough with chutney',
    ],
    answer: 1,
  },
]
