import { Component } from '@angular/core';

import {
  LucideAngularModule,
  CodeXml,
  Server,
  Monitor,
  Database,
  Wrench,
  Rocket
} from 'lucide-angular';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  skillCategories = [
    {
      icon: CodeXml,
      title: 'Programming',
      skills: [
        'Java',
        'OOP',
        'Collections',
        'Data Structures',
        'Algorithms'
      ]
    },
    {
      icon: Server,
      title: 'Backend Development',
      skills: [
        'Spring Boot',
        'REST APIs',
        'Spring Data JPA',
        'Hibernate'
      ]
    },
    {
      icon: Monitor,
      title: 'Frontend Development',
      skills: [
        'Angular',
        'TypeScript',
        'HTML5',
        'CSS3'
      ]
    },
    {
      icon: Database,
      title: 'Database Management',
      skills: [
        'SQL',
        'MySQL',
        'H2 Database'
      ]
    },
    {
      icon: Wrench,
      title: 'Development & Testing',
      skills: [
        'Git',
        'GitHub',
        'Postman',
        'JUnit',
        'Maven',
        'VS Code'
      ]
    },
    {
      icon: Rocket,
      title: 'Currently Exploring',
      skills: [
        'Microservices',
        'Advanced DSA',
        'Angular 20',
        'AI Fundamentals'
      ]
    }
  ];

}