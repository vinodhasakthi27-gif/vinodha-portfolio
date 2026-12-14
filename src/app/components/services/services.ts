import { Component } from '@angular/core';

import {
  LucideAngularModule,
  LucideIconData,
  Monitor,
  Server,
  Database,
  Wrench,
  ArrowUpRight
} from 'lucide-angular';

interface Service {
  id: number;
  icon: LucideIconData;
  title: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {

  readonly ArrowUpRight = ArrowUpRight;

  services: Service[] = [

    {
      id: 1,
      icon: Monitor,
      title: 'Website Development',
      description:
        'Modern websites built for your business and personal needs.',

      features: [
        'Portfolio websites',
        'Landing pages',
        'Responsive websites'
      ]
    },

    {
      id: 2,
      icon: Server,
      title: 'Backend Development',
      description:
        'Reliable backend solutions using Java and Spring Boot.',

      features: [
        'REST APIs',
        'Business logic',
        'CRUD operations'
      ]
    },

    {
      id: 3,
      icon: Database,
      title: 'Database Development',
      description:
        'Structured and efficient relational database solutions.',

      features: [
        'Database design',
        'SQL queries',
        'Data integration'
      ]
    },

    {
      id: 4,
      icon: Wrench,
      title: 'Website Customization',
      description:
        'Enhancing existing websites and user experiences.',

      features: [
        'UI customization',
        'Responsive layouts',
        'Bug fixing'
      ]
    }

  ];

}