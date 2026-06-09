import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../../services/character-service';
import { Character } from '../../model/character';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tanques',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tanques.html',
  styleUrl: './tanques.css',
})
export class Tanques implements OnInit {

  public characters: Character[] = [];

  constructor(private _characterService: CharacterService) {}

  ngOnInit(): void {
    this._characterService.getTanks().subscribe(data => {
      this.characters = data;
    });
  }
}