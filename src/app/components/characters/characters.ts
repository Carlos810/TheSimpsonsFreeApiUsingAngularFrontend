import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/character';
import { SimpsonsService } from '../../services/simpsons.service'

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.css',
})
export class Characters implements OnInit {

  characters: Character[] = [];
  loading: boolean = true;

  constructor(
    private charactersService: SimpsonsService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
        this.charactersService.getCharacters().subscribe((resp: Character[]) => {
        console.log('DATA: RESPUESTA COMPLETA', resp);
        this.characters = resp; // CONFIRMAMOS que es un array
        console.log('DATA: ASIGNADO', this.characters.length);
        this.loading = false;
        this.cdr.detectChanges(); // forzamos la detección de cambios
        });
    }
}
