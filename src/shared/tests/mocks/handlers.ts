import { http, HttpResponse } from 'msw';
import { peopleData } from './peopleData';

export const handlers = [
  http.get('https://swapi.py4e.com/api/people/', () => {
    return HttpResponse.json(peopleData);
  }),
];
