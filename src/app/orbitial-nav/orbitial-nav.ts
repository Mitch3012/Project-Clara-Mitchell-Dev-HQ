import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ClaraModal } from '../clara-modal/clara-modal';
import { Location } from '@angular/common';

@Component({
  imports: [ClaraModal],
  selector: 'app-orbitial-nav',
  styleUrl: './orbitial-nav.css',
  templateUrl: './orbitial-nav.html',
})
export class OrbitialNav {
  private location = inject(Location);
  showClara = signal(false);
  showEasterEgg = signal(false);
  private router = inject(Router);
  home() {
    this.router.navigate(['/']);
  }

  projects() {
    this.router.navigate(['projects']);
  }

  resume() {
    this.router.navigate(['resume']);
  }

  recommendations() {
    window.open(
      'https://www.linkedin.com/in/mitch3012jcm/details/recommendations',
      '_blank',
      'noopener, noreferrer',
    );
  }

  contactMe() {
    this.router.navigate(['contact-me']);
  }

  claraAI() {
    this.showClara.set(true);
  }
  closeClara() {
    this.showClara.set(false);
    this.showEasterEgg.set(true);

    setTimeout(() => {
      this.showEasterEgg.set(false);
    }, 4000);
  }
  back() {
    this.location.back();
  }
  forward() {
    this.location.forward();
  }
}
