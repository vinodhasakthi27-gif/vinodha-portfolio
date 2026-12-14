import { Component } from '@angular/core';

import {
  LucideAngularModule,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Download,
  Leaf,
  Database,
  BriefcaseBusiness,
  ChevronDown
} from 'lucide-angular';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

  readonly Github = Github;
readonly Linkedin = Linkedin;
readonly Mail = Mail;
readonly ArrowUpRight = ArrowUpRight;
readonly Download = Download;
readonly Leaf = Leaf;
readonly Database = Database;
readonly BriefcaseBusiness = BriefcaseBusiness;
readonly ChevronDown = ChevronDown;

  githubUrl = 'https://github.com/vinodhasakthi27-gif';
  linkedinUrl = 'https://www.linkedin.com/in/vinodhasakthi27';
  email = 'vinoprofessional27@gmail.com';



}