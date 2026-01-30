import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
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
      avatarUrl: 'assets/team/member-1.jpg'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Head of Cloud Services',
      bio: 'Cloud architecture specialist and AWS certified',
      avatarUrl: 'assets/team/member-2.jpg'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'Security Lead',
      bio: 'Cybersecurity expert with 12+ years experience',
      avatarUrl: 'assets/team/member-3.jpg'
    },
    {
      id: 4,
      name: 'James Patel',
      role: 'Infrastructure Architect',
      bio: 'Specialist in large-scale network and data center design.',
      avatarUrl: 'assets/team/member-4.jpg'
    },
    {
      id: 5,
      name: 'Laura Müller',
      role: 'Client Success Director',
      bio: 'Leads strategic engagements and long-term client partnerships.',
      avatarUrl: 'assets/team/member-5.jpg'
    }
  ];
}
