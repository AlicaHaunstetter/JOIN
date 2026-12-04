import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-desktop',
  styleUrl: './nav-desktop.scss',
  templateUrl: './nav-desktop.html',
})
export class NavDesktop {}
