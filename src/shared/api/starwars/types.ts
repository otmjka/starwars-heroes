export type DateStr = string;
export type Url = string;

export type HeroItem = {
  name: string; // 'Luke Skywalker',
  height: string; // '172',
  mass: string; // '77',
  hair_color: string; // 'blond',
  skin_color: string; // 'fair',
  eye_color: string; // 'blue',
  birth_year: string; // '19BBY',
  gender: string; // 'male',
  homeworld: Url; // 'https://swapi.py4e.com/api/planets/1/',
  films: Array<Url>; // [ 'https://swapi.py4e.com/api/films/1/', ... ]
  species: Array<Url>; // ['https://swapi.py4e.com/api/species/1/'],
  vehicles: Array<Url>; // [ 'https://swapi.py4e.com/api/vehicles/14/', ... ]
  starships: Array<Url>; // ['https://swapi.py4e.com/api/starships/12/', ... ]
  created: DateStr; // '2014-12-09T13:50:51.644000Z',
  edited: DateStr; // '2014-12-20T21:17:56.891000Z',
  url: Url; // 'https://swapi.py4e.com/api/people/1/',
};

export type HeroListResponse = {
  count: number; // 87,
  next: string | null; // 'https://swapi.py4e.com/api/people/?page=2',
  previous: string | null; // null
  results: Array<HeroItem>;
};
