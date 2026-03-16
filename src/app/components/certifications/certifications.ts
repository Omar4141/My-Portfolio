import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';

interface Certification {
  title: string;
  organization: string;
  year: string;
  link?: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './certifications.html',
})
export class Certifications {
  protected readonly certifications: Certification[] = [
    {
      title: 'Front-End Web Developer Nanodegree',
      organization: 'Udacity',
      year: '2022',
      link: 'https://s3-us-west-2.amazonaws.com/udacity-printer/production/certificates/0881d0c0-42be-487a-8c04-1eec5dcc5808.pdf',
    },
    {
      title: 'Elements of AI for Business',
      organization: 'Minnalearn',
      year: '2026',
      link: 'https://courses.minnalearn.com/certificate/en/elements-of-ai-for-business/31ac284a-fa12-4c31-a983-48657b6bd97b',
    },
    {
      title: ' EF SET English Certificate (C1 Advanced)',
      organization: 'EF SET',
      year: '2026',
      link: 'https://cert.efset.org/oeagjx',
    },
  ];
}
