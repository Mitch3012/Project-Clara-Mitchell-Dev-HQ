import { Component } from '@angular/core';
import type { ResumeInterface } from './resume-interface';
import { OrbitialNav } from '../orbitial-nav/orbitial-nav';
import { SocialLinks } from '../social-links/social-links';

@Component({
  imports: [OrbitialNav, SocialLinks],
  selector: 'app-resume',
  styleUrl: './resume.css',
  templateUrl: './resume.html',
})
export class Resume {
  readonly technicalSkills: ResumeInterface[] = [
    {
      category: 'Programming Languages',
      skills: [
        'TypeScript',
        'JavaScript (ES6+)',
        'Python (Foundational)',
        'C# (Currently Studying)',
      ],
    },
    {
      category: 'Frameworks and Libraries',
      skills: ['Angular', 'React', 'Express.js', 'Tailwind CSS'],
    },
    {
      category: 'Application Development',
      skills: [
        'Reactive Forms',
        'Angular Signals',
        'Angular Router',
        'Component Communication',
        'CRUD Operations',
        'Responsive Web Design',
      ],
    },
    {
      category: 'Web Technologies',
      skills: ['HTML5', 'CSS3'],
    },
    {
      category: 'Backend and Databases',
      skills: [
        'Node.js',
        'Firebase',
        'Cloud Firestore',
        'SQLite',
        'SQL fundamentals',
        'REST APIs',
        'Firebase Authenication',
      ],
    },
    {
      category: 'Development Tools and Practices',
      skills: [
        'Git & GitHub',
        'Visual Studio Code',
        'npm',
        'AI-assisted development',
        'Debugging',
        'Web accessibility',
        'Application security fundamentals',
        'Firestore Security Rules',
        'Firebase App Check',
      ],
    },
    {
      category: 'Testing and Quality Assurance',
      skills: ['Vitest', 'Angular TestBed', 'Playwright', 'Unit Testing', 'End-to-End Testing'],
    },
    {
      category: 'Ongoing Professional Development',
      skills: ['Back-end engineering', 'Data structures', 'Algorithms', 'Discrete mathematics'],
    },
  ];

  readonly transferableSkills: string[] = [
    'Problem-solving and analytical thinking',
    'Clear communication and teamwork',
    'Working under pressure and meeting deadlines',
    'Attention to detail and accuracy',
    'Customer-focused mindset and user experience awareness',
    'Adaptability and continuous learning',
    'Stakeholder communication and relationship management',
    'Regulatory compliance and risk awareness',
    'Independent working and personal accountability',
    'Time management and prioritisation',
    'Process improvement and efficiency',
    'Professional resilience and persistence',
  ];
}
