import { Component } from '@angular/core';
import { HeaderMobile } from '../header-mobile/header-mobile';
import { HeaderDesktop } from '../header-desktop/header-desktop';
import { NavMobile } from '../nav-mobile/nav-mobile';
import { NavDesktop } from '../nav-desktop/nav-desktop';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [HeaderMobile, HeaderDesktop, NavMobile, NavDesktop, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
