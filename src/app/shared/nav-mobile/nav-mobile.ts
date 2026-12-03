import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-mobile',
  styleUrl: './nav-mobile.scss',
  templateUrl: './nav-mobile.html',
})
export class NavMobile {}
