import { Component } from '@angular/core';

import {
  LucideAngularModule,
  ArrowUp
} from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  readonly ArrowUp = ArrowUp;

  currentYear = new Date().getFullYear();

  navigationLinks = [
    { label: 'Home', url: '#home' },
    { label: 'About', url: '#about' },
    { label: 'Skills', url: '#skills' },
    { label: 'Experience', url: '#experience' },
    { label: 'Education', url: '#education' },
    { label: 'Projects', url: '#projects' },
    { label: 'Services', url: '#services' },
    { label: 'Contact', url: '#contact' }
  ];

  scrollToTop(): void {

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth'
    });

  }
}