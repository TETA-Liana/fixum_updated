import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services: Service[] = [
    {
      id: 1,
      title: 'Managed IT Services',
      description: 'Comprehensive IT infrastructure management and support',
      icon: '🖥️',
      features: ['24/7 Monitoring', 'Proactive Maintenance', 'Security Management']
    },
    {
      id: 2,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services',
      icon: '☁️',
      features: ['Cloud Migration', 'Infrastructure Setup', 'Cost Optimization']
    },
    {
      id: 3,
      title: 'Cybersecurity',
      description: 'Advanced security solutions to protect your business',
      icon: '🔒',
      features: ['Threat Detection', 'Compliance', 'Incident Response']
    },
    {
      id: 4,
      title: 'Network Solutions',
      description: 'Robust and secure network infrastructure',
      icon: '🌐',
      features: ['Network Design', 'Optimization', 'Load Balancing']
    },
    {
      id: 5,
      title: 'Data & Analytics',
      description: 'Transform data into actionable business insights',
      icon: '📊',
      features: ['Data Warehousing', 'BI Solutions', 'Analytics Platform']
    },
    {
      id: 6,
      title: 'IT Consulting',
      description: 'Expert guidance for your digital transformation journey',
      icon: '💡',
      features: ['Strategy Planning', 'Technology Assessment', 'Roadmapping']
    }
  ];
}
