import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
})
export class About implements AfterViewInit, OnDestroy {
  protected aboutText = `I'm a passionate front-end developer specializing in building modern, responsive web applications with React. I enjoy transforming complex ideas into intuitive user interfaces and smooth user experiences.

My main focus is React development, while I also have experience working with Angular and Vue.js.

I work extensively with modern JavaScript (ES6+), TypeScript, and REST APIs to create scalable and maintainable applications. I care deeply about clean architecture, performance, and crafting interfaces that feel fast, accessible, and visually polished.`;

  private hasAnimated = false;
  private observer?: IntersectionObserver;

  @ViewChild('aboutSection') private aboutSection?: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    if (!this.aboutSection) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animateElements();
            this.observer?.unobserve(entry.target as Element);
          }
        });
      },
      { threshold: 0.6 }
    );

    this.observer.observe(this.aboutSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private animateElements(): void {
    const section = this.aboutSection?.nativeElement;
    if (!section) {
      return;
    }

    const selectors = [
      '[data-about-title]',
      '[data-about-avatar]',
      '[data-about-heading]',
      '[data-about-paragraph]',
      '[data-about-card]',
    ];

    const elements: HTMLElement[] = [];
    selectors.forEach((selector) => {
      section.querySelectorAll<HTMLElement>(selector).forEach((el) =>
        elements.push(el)
      );
    });

    elements.forEach((el, index) => {
      const delay = index * 120;
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add('about-fade-up-visible');
    });
  }
}
