import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';

type SkillIcon =
  | 'javascript'
  | 'angular'
  | 'react'
  | 'typescript'
  | 'rest'
  | 'responsive'
  | 'git'
  | 'ui';

interface SkillCard {
  title: string;
  description: string;
  icon: SkillIcon;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly skills: SkillCard[] = [
    {
      title: 'JavaScript (ES6+)',
      icon: 'javascript',
      description:
        'Writing modern JavaScript using ES6+ features such as modules, promises, async/await, and modern syntax.',
    },
    {
      title: 'Angular Development',
      icon: 'angular',
      description:
        'Developing scalable and maintainable front-end applications using Angular and TypeScript.',
    },
    {
      title: 'React Development',
      icon: 'react',
      description:
        'Building modern component-based user interfaces with React. React is my primary framework, while I am also familiar with Angular and Vue.js.',
    },
    {
      title: 'TypeScript Development',
      icon: 'typescript',
      description:
        'Writing scalable and maintainable front-end applications using strongly typed TypeScript.',
    },
    {
      title: 'REST API Integration',
      icon: 'rest',
      description:
        'Integrating RESTful APIs and handling asynchronous data to create dynamic web applications.',
    },
    {
      title: 'Responsive Design',
      icon: 'responsive',
      description:
        'Creating mobile-first responsive layouts that work seamlessly across all screen sizes and devices.',
    },
    {
      title: 'Version Control (Git)',
      icon: 'git',
      description:
        'Managing project history, collaboration, and version control using Git and GitHub.',
    },
    {
      title: 'UI Implementation',
      icon: 'ui',
      description:
        'Transforming design mockups (Figma or UI designs) into pixel-perfect responsive interfaces.',
    },
  ];
}
