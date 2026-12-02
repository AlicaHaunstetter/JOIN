import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderDesktop } from './shared/header-desktop/header-desktop';
import { HeaderMobile } from './shared/header-mobile/header-mobile';
import { NavDesktop } from './shared/nav-desktop/nav-desktop';
import { NavMobile } from './shared/nav-mobile/nav-mobile';

@Component({
  imports: [RouterOutlet, HeaderDesktop, HeaderMobile, NavDesktop, NavMobile],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('join-angular');
}
