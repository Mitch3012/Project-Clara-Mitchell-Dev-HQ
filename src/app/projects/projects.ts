import { Component } from '@angular/core';
import { OrbitialNav } from '../orbitial-nav/orbitial-nav';
import { SocialLinks } from '../social-links/social-links';

@Component({
  imports: [OrbitialNav, SocialLinks],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {}
