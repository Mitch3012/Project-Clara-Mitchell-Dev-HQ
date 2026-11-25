import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SocialLinks } from './social-links/social-links';
import { OrbitialNav } from './orbitial-nav/orbitial-nav';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'social-links', component: SocialLinks },
  { path: 'orbital-nav', component: OrbitialNav },
];
