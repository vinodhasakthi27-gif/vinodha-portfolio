import {
  Component,
  signal,
  computed
} from '@angular/core';

import {
  LucideAngularModule,
  LucideIconData,
  CodeXml,
  Pill,
  Github,
  ExternalLink,
  ArrowUpRight,
  X,
  CheckCircle2
} from 'lucide-angular';

interface Project {
  id: number;
  title: string;
  category: string;
  type: string;
  icon: LucideIconData;
  description: string;
  overview: string;
  image: string;
  technologies: string[];
  features: string[];
  contributions: string[];
  status: string;
  githubUrl: string;
  liveUrl: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  readonly Github = Github;
  readonly ExternalLink = ExternalLink;
  readonly ArrowUpRight = ArrowUpRight;
  readonly X = X;
  readonly CheckCircle2 = CheckCircle2;

  selectedCategory = signal('All Projects');

  selectedProject = signal<Project | null>(null);

  projects: Project[] = [

    // PROJECT 1

    {
      id: 1,

      title: 'Personal Portfolio',

      category: 'Frontend',

      type: 'Personal Project',

      icon: CodeXml,

      description:
        'A responsive personal portfolio showcasing my technical skills, professional experience and software development journey.',

      overview:
        'A modern personal portfolio developed using Angular 20, featuring a responsive interface, interactive navigation and dynamic project management.',

      image: '',

      technologies: [
        'Angular 20',
        'TypeScript',
        'HTML5',
        'CSS3'
      ],

      features: [
        'Standalone Angular component architecture',
        'Responsive user interface',
        'Interactive section navigation',
        'Dynamic project filtering',
        'Reusable project details popup',
        'Custom animations and visual effects',
        'Contact form with input validation'
      ],

      contributions: [],

      status: 'Completed',

      githubUrl: '',

      liveUrl: ''
    },

    // PROJECT 2

    {
      id: 2,

      title: 'PharmaTrack',

      category: 'Full Stack',

      type: 'Internship Team Project',

      icon: Pill,

      description:
        'A full-stack application for managing clinical trials, pharmaceutical manufacturing, quality control and supply chain operations.',

      overview:
        'PharmaTrack is a pharmaceutical management application developed as a team project during my internship. It connects clinical trial, manufacturing, quality control and supply chain workflows through a centralized platform.',

      image: '',

      technologies: [
        'Angular 20',
        'TypeScript',
        'Java',
        'Spring Boot',
        'REST APIs',
        'Spring Data JPA',
        'Hibernate',
        'SQL',
        'H2 Database',
        'JUnit',
        'Postman'
      ],

      features: [
        'Clinical trial management',
        'Batch manufacturing management',
        'Quality control test management',
        'Raw material usage tracking',
        'Deviation and CAPA management',
        'Pharmaceutical supply chain workflows'
      ],

      contributions: [
        'Batch Manufacturing module development',
        'Quality Control Test module development',
        'Raw Material Usage management',
        'Deviation and CAPA Management',
        'REST API development using Spring Boot',
        'Business logic and status transition validation',
        'Database integration using Spring Data JPA',
        'Controller and integration testing using JUnit and H2'
      ],

      status: 'Completed',

      githubUrl: '',

      liveUrl: ''
    }

  ];


  // DYNAMIC CATEGORIES

  get categories(): string[] {

    return [
      'All Projects',
      ...new Set(
        this.projects.map(project => project.category)
      )
    ];

  }


  // FILTER PROJECTS

  filteredProjects = computed(() => {

    const category = this.selectedCategory();

    if (category === 'All Projects') {
      return this.projects;
    }

    return this.projects.filter(
      project => project.category === category
    );

  });


  // SELECT CATEGORY

  selectCategory(category: string): void {

    this.selectedCategory.set(category);

  }


  // OPEN PROJECT POPUP

  openProject(
    project: Project,
    dialog: HTMLDialogElement
  ): void {

    this.selectedProject.set(project);

    if (!dialog.open) {
      dialog.showModal();
    }

  }


  // CLOSE PROJECT POPUP

  closeProject(dialog: HTMLDialogElement): void {

    dialog.close();

  }


  // RESET SELECTED PROJECT

  onDialogClose(): void {

    this.selectedProject.set(null);

  }


  // CLOSE WHEN CLICKING OUTSIDE

  onBackdropClick(
    event: MouseEvent,
    dialog: HTMLDialogElement
  ): void {

    if (event.target === dialog) {

      const rect = dialog.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {
        this.closeProject(dialog);
      }

    }

  }

}