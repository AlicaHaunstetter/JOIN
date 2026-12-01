import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { MainNav } from './shared/main-nav/main-nav';

@Component({
  imports: [RouterOutlet, Header, MainNav],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('join-angular');
}
