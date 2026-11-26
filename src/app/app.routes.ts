import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SocialLinks } from './social-links/social-links';
import { OrbitialNav } from './orbitial-nav/orbitial-nav';
import { Projects } from './projects/projects';
import { Resume } from './resume/resume';
import { ContactMe } from './contact-me/contact-me';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'social-links', component: SocialLinks },
  { path: 'orbital-nav', component: OrbitialNav },
  { path: 'projects', component: Projects },
  { path: 'resume', component: Resume },
  { path: 'contact-me', component: ContactMe },
];
