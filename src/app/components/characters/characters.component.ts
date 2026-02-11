import { Component, OnInit } from '@angular/core';
import { SimpsonsService } from '../../services/simpsons.service';
import { Character } from '../../models/character';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.css']
})
export class CharactersComponent implements OnInit {
  loading: boolean = true;
  characters: Character[] = [];

  constructor(private simpsons: SimpsonsService) {}

  ngOnInit(): void {
    this.simpsons.getCharacters().subscribe({
      next: (res: Character[]) => {
        this.characters = res || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
