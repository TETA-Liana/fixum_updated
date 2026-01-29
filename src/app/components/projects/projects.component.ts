import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  stack: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'Enterprise Infrastructure Overhaul',
      description: 'Placeholder description for a large-scale infrastructure modernization project.',
      stack: ['Cloud', 'Networking', 'Security'],
    },
    {
      id: 2,
      title: 'Cloud Migration Program',
      description: 'Placeholder description for a multi-phase cloud migration initiative.',
      stack: ['Azure', 'Automation', 'Monitoring'],
    },
    {
      id: 3,
      title: 'Security Hardening & Compliance',
      description: 'Placeholder description for a security and compliance engagement.',
      stack: ['Zero Trust', 'Governance', 'Audit'],
    },
  ];
}
