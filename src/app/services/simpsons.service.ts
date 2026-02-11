import { Injectable } from '@angular/core';
import { CharacterResponse } from '../models/character-response';
import{HttpClient} from '@angular/common/http';
import{map, Observable} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class SimpsonsService {
  private apiUrl: string = 'https://thesimpsonsapi.com/api/characters';

  constructor(private http: HttpClient) { }

  getCharacters() {
    return  this.http
    .get<CharacterResponse>(this.apiUrl)
    .pipe(map(response => response.results));
  }
}
