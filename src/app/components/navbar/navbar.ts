
import {
  Component,
  signal,
  HostListener,
  afterNextRender
} from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  menuOpen = signal(false);

  activeSection = signal('home');

  navigationLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Contact Me', id: 'contact' }
  ];

  constructor() {
    afterNextRender(() => {
      this.updateActiveSection();
    });
  }

  toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  updateActiveSection(): void {

    const navbarHeight =
      document.querySelector('app-navbar')
        ?.getBoundingClientRect().height ?? 76;

    const scrollPosition =
      navbarHeight + 60;

    let currentSection = 'home';

    for (const link of this.navigationLinks) {

      const section =
        document.getElementById(link.id);

      if (
        section &&
        section.getBoundingClientRect().top
          <= scrollPosition
      ) {
        currentSection = link.id;
      }
    }

    this.activeSection.set(currentSection);
  }

  @HostListener('window:resize')
  onResize(): void {

    if (window.innerWidth > 1150) {
      this.closeMenu();
    }

    this.updateActiveSection();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}
