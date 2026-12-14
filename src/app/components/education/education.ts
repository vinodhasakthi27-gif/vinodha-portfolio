import { Component } from '@angular/core';

import {
  LucideAngularModule,
  GraduationCap,
  BookOpen,
  School
} from 'lucide-angular';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {

  educationDetails = [
    {
      id: 1,
      icon: GraduationCap,
      level: 'Undergraduate Degree',
      qualification: 'Electronics and Communication Engineering',
      institution: 'R.M.D Engineering College',
      duration: '2022 – 2026',
      score: '8.8/10',
      scoreLabel: 'CGPA'
    },
    {
      id: 2,
      icon: BookOpen,
      level: 'Higher Secondary',
      qualification: '12th Standard',
      institution: 'Model School, Nangavalli',
      duration: '2021 – 2022',
      score: '83%',
      scoreLabel: 'Percentage'
    },
    {
      id: 3,
      icon: School,
      level: 'Secondary Education',
      qualification: '10th Standard',
      institution: 'Model School, Nangavalli',
      duration: '2019 – 2020',
      score: '81.2%',
      scoreLabel: 'Percentage'
    }
  ];

}