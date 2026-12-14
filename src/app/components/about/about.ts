import { Component } from '@angular/core';

import {
  LucideAngularModule,
  CodeXml,
  Lightbulb,
  BookOpen,
  Users,
  BriefcaseBusiness
} from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  readonly CodeXml = CodeXml;
  readonly BriefcaseBusiness = BriefcaseBusiness;

  qualities = [
    {
      icon: CodeXml,
      title: 'Clean Code',
      description: 'Writing readable and maintainable code.'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Approaching challenges with logical thinking.'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'Exploring new skills and technologies.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Learning, sharing and growing together.'
    }
  ];

}