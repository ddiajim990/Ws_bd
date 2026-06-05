import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../../services/character-service';
import { Character } from '../../model/character';

@Component({
  selector: 'app-multi-role',
  imports: [],
  templateUrl: './multi-role.html',
  styleUrl: './multi-role.css'
})
export class MultiRole implements OnInit {
  public characters: Character[] = [];

  constructor(private _characterService: CharacterService) {}

  ngOnInit(): void {
    this._characterService.getMultiRoleCharacters().subscribe(result => {
      this.characters = result;
    });
  }
}