import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-social-links',
  styleUrl: './social-links.css',
  templateUrl: './social-links.html',
})
export class SocialLinks {
  socialLinks = [
    {
      platform: 'LinkedIn',
      img: '/icons/linkedindarkmode.png',
      url: 'https://www.linkedin.com/in/mitch3012jcm/',
      alt: 'Visit my LinkedIn Profile',
    },
    {
      platform: 'GitHub',
      img: '/icons/githubdarkmode.png',
      url: 'https://github.com/Mitch3012',
      alt: 'Visit my GitHub Profile',
    },
    {
      platform: 'LeetCode',
      img: '/icons/leetcodedarkmode.png',
      url: 'https://leetcode.com/u/kiydHKfcBa/',
      alt: 'Visit my LeetCode Profile',
    },
    {
      platform: 'Fiverr',
      img: '/icons/fiverrdarkmode.png',
      url: 'https://www.fiverr.com/johnmitchell108/',
      alt: 'Visit my Fiverr profile for freelancing enquiries ',
    },
    {
      platform: 'Upwork',
      img: '/icons/upworkdarkmode.png',
      url: 'https://www.upwork.com/freelancers/~01e03df25c180178cb?viewMode=1',
      alt: 'Visit my Upwork profile for freelancing enquiries',
    },
  ];
}
