import { AfterViewInit, Directive, ElementRef, Inject, Input, OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements AfterViewInit, OnDestroy {
  @Input('appScrollRevealDelay') delay = 0;

  private observer?: IntersectionObserver;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private readonly platformId: Object,
  ) {}

  ngAfterViewInit(): void {
    const element = this.el.nativeElement;

    // Ensure base transition classes and hidden initial state
    element.classList.add('transform', 'transition-all', 'duration-700', 'ease-out');
    element.classList.add('opacity-0', 'translate-y-10');

    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      this.reveal();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          this.reveal();
          this.observer?.unobserve(entry.target as HTMLElement);
        }
      },
      {
        threshold: 0.2,
      },
    );

    this.observer.observe(element);
  }

  private reveal(): void {
    const element = this.el.nativeElement;

    if (this.delay > 0) {
      element.style.transitionDelay = `${this.delay}ms`;
    }

    element.classList.remove('opacity-0', 'translate-y-10');
    element.classList.add('opacity-100', 'translate-y-0');
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
