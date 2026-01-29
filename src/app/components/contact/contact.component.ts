import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    company: '',
    message: ''
  };

  submitted = false;
  isLoading = false;

  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      this.isLoading = true;
      // Simulate form submission
      setTimeout(() => {
        this.submitted = true;
        this.isLoading = false;
        this.formData = { name: '', email: '', company: '', message: '' };
        setTimeout(() => {
          this.submitted = false;
        }, 3000);
      }, 1000);
    }
  }
}
