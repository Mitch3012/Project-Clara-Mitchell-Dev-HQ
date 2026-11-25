import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-orbitial-nav',
  styleUrl: './orbitial-nav.css',
  templateUrl: './orbitial-nav.html',
})
export class OrbitialNav {
  home() {
    console.log('homeclicked');
  }

  projects() {
    console.log('projectsclicked');
  }

  resume() {
    console.log('resumeclicked');
  }

  recommendations() {
    console.log('recommendclicked');
  }

  contactMe() {
    console.log('contactclicked');
  }

  claraAI() {
    console.log('ClaraAIClicked');
  }
  dwnldresume() {
    console.log('DownloadResumeClicked');
  }
}
