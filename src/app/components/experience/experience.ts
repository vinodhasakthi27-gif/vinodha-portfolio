
import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Building2,
  MapPin,
  BriefcaseBusiness,
  CalendarDays
} from 'lucide-angular';

interface WorkExperience {
  id: number;
  role: string;
  company: string;
  duration: string;
  location: string;
  type: string;
  current: boolean;
  responsibilities: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {

  readonly BuildingIcon = Building2;
  readonly LocationIcon = MapPin;
  readonly BriefcaseIcon = BriefcaseBusiness;
  readonly CalendarIcon = CalendarDays;

  experiences: WorkExperience[] = [
    {
      id: 1,
      role: 'Program Analyst Trainee',
      company: 'Cognizant',
      duration: 'September 2026 – Present',
      location: 'Kochi, India',
      type: 'Full-time',
      current: true,
      responsibilities: [
        'Strengthening enterprise application development skills through technical training.',
        'Gained practical experience in Java, Spring Boot, REST APIs and SQL during internship training.',
        'Expanding knowledge of software development and microservices.'
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'REST APIs',
        'SQL'
      ]
    },
    {
      id: 2,
      role: 'Full Stack Development Intern',
      company: 'Krutanic Solutions',
      duration: '3-Month Internship',
      location: '',
      type: 'Internship',
      current: false,
      responsibilities: [
        'Gained practical exposure to full-stack web development.',
        'Developed foundational skills in HTML and CSS.',
        'Improved understanding of frontend development and web application structure.'
      ],
      technologies: [
        'HTML5',
        'CSS3',
        'Web Development'
      ]
    }
  ];
}
