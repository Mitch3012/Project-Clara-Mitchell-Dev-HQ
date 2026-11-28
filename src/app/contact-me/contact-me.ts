import { Component } from '@angular/core';
import { OrbitialNav } from '../orbitial-nav/orbitial-nav';
import { SocialLinks } from '../social-links/social-links';

interface ContactDetails {
  label: string;
  value: string;
  href?: string;
  icon: string;
}

@Component({
  imports: [OrbitialNav, SocialLinks],
  selector: 'app-contact-me',
  styleUrl: './contact-me.css',
  templateUrl: './contact-me.html',
})
export class ContactMe {
  readonly contactDetails: ContactDetails[] = [
    {
      label: 'Email',
      value: 'john@johnmitchelldev.co.uk',
      href: 'mailto:john@johnmitchelldev.co.uk',
      icon: '/contact-icons/email.png',
    },
    {
      label: 'Telephone',
      value: '+44 7394 548527',
      href: 'tel:+447394548527',
      icon: '/contact-icons/phone.png',
    },
    { label: 'Location', value: 'Birmingham, UK', icon: '/contact-icons/location.png' },
  ];
}
