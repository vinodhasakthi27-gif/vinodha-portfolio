
import { Component } from '@angular/core';

interface Certification {
  id: number;
  title: string;
  organization: string;
  category: string;
  issuedDate: string;
  certificateUrl: string;
}

interface Achievement {
  id: number;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css'
})
export class Certifications {

  certifications: Certification[] = [
    {
      id: 1,
      title: 'Your Certificate Title',
      organization: 'Issuing Organization',
      category: 'Web Development',
      issuedDate: '',
      certificateUrl: ''
    }
  ];

  achievements: Achievement[] = [
    {
      id: 1,
      icon: '🏆',
      title: 'Campus Placement',
      description:
        'Successfully secured a career opportunity at Cognizant through campus recruitment.'
    },
    {
      id: 2,
      icon: '🎓',
      title: 'Engineering Graduate',
      description:
        'Completed undergraduate studies in Electronics and Communication Engineering.'
    },
    {
      id: 3,
      icon: '💻',
      title: 'Internship Experience',
      description:
        'Gained practical exposure to software development through technical internships.'
    }
  ];

}
