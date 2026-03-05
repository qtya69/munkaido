/*
* File: app.ts
* Author: Traxler Koppány
* Copyright: 2026, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-03-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('munkaido');
}
