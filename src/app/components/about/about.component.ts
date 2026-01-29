import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Chief Technology Officer',
      bio: 'Former Senior Engineer with 15+ years in enterprise IT',
      avatar: '👩‍💼'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Head of Cloud Services',
      bio: 'Cloud architecture specialist and AWS certified',
      avatar: '👨‍💻'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'Security Lead',
      bio: 'Cybersecurity expert with 12+ years experience',
      avatar: '👩‍🔬'
    }
  ];
}
