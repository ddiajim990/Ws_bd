import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive], // <-- IMPORTANTE: Añadir esto aquí
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
}