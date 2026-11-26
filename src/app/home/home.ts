import { Component } from '@angular/core';
import { SocialLinks } from '../social-links/social-links';
import { OrbitialNav } from '../orbitial-nav/orbitial-nav';

@Component({
  imports: [SocialLinks, OrbitialNav],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
