import { Component } from '@angular/core';
import { SocialLinks } from '../social-links/social-links';

@Component({
  imports: [SocialLinks],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
