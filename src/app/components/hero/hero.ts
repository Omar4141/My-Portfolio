import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './hero.html',
})
export class Hero implements OnInit, OnDestroy {
  protected readonly displayText = signal('');
  protected readonly isDeleting = signal(false);

  private readonly titles = [
    'Front-End Developer',
    'React & TypeScript Developer',
    'UI Enthusiast',
  ];

  private titleIndex = 0;
  private charIndex = 0;
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit() {
    this.type();
  }

  ngOnDestroy() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
  }

  private type() {
    const currentTitle = this.titles[this.titleIndex];

    if (!this.isDeleting()) {
      this.displayText.set(currentTitle.substring(0, this.charIndex + 1));
      this.charIndex++;

      if (this.charIndex === currentTitle.length) {
        this.isDeleting.set(true);
        this.timeoutId = setTimeout(() => this.type(), 1800);
        return;
      }
      this.timeoutId = setTimeout(() => this.type(), 100);
    } else {
      this.displayText.set(currentTitle.substring(0, this.charIndex - 1));
      this.charIndex--;

      if (this.charIndex === 0) {
        this.isDeleting.set(false);
        this.titleIndex = (this.titleIndex + 1) % this.titles.length;
      }
      this.timeoutId = setTimeout(() => this.type(), 50);
    }
  }
}
