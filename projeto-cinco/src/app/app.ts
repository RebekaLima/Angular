import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuintoComponente } from './quinto-componente/quinto-componente';
import { SextoComponente } from './sexto-componente/sexto-componente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, QuintoComponente, SextoComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-cinco');
}
