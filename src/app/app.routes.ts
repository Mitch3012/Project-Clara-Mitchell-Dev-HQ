import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SocialLinks } from './social-links/social-links';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'social-links', component: SocialLinks },
];
