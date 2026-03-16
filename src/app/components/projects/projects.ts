import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-projects',
  standalone: true,
   imports: [ScrollRevealDirective],
  templateUrl: './projects.html',
})
export class Projects {
  constructor(private readonly sanitizer: DomSanitizer) {}

  protected getSafeLiveUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  protected readonly projects = [
    {
      title: 'Task Manager Dashboard',
      description:
        'A full-featured task management app with drag-and-drop, filtering, local storage persistence, and dark/light theme support, AI chatbot.',
      tags: ['React', 'JavaScript', 'Tailwind CSS'],
      github: 'https://github.com/Omar4141/task-manager-dashboard',
      live: 'https://task-manager-dashboard-alpha.vercel.app/',
      previewImage: '/taskP%20-%20Copy.jpg',
      previewOnHover: true,
    },
    {
      title: 'Recipe Finder',
      description:
        'A recipe search app that uses TheMealDB a public API to find recipes by ingredients, with bookmarking and responsive card layout.',
      tags: ['React', 'TypeScript', 'REST API', 'Tailwind CSS'],
      github: '#',
      live: 'https://react-recipe-app-nu-inky.vercel.app/',
      previewOnHover: true,
      previewImage: '/picRecipe.jpg',
    },
    {
      title: 'Gym-v1',
      description:
        'Graduation Project: Gym-V1 is a modern fitness website where users can explore workouts, learn about exercises, and navigate an interactive training platform with a responsive and user-friendly interface.',
      tags: ['Vue', 'JavaScript', 'Tailwind CSS', 'HTML5'],
      github: 'https://github.com/MarwanMaher0/gym-v1',
      live: 'https://gym-v1.vercel.app/#/',
      previewImage: '/Gym-v1.jpg',
      previewOnHover: true,
    },
    {
      title: 'Massively Template',
      description:
        'Massively Landing Page is a responsive website built with HTML5 and CSS3 and represents my first project to practice and develop my front-end development skills.',
      tags: [ 'HTML5', 'CSS3'],
      github: 'https://github.com/Omar4141/Fproject',
      live: 'https://massively-lovat.vercel.app/',
      previewImage: '/Massively.jpg',
      previewOnHover: true,

    },
  ];
}
