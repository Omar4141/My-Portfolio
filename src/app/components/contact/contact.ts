import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../shared/scroll-reveal.directive';
import { FormsModule, NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollRevealDirective, NgIf],
  templateUrl: './contact.html',
})
export class Contact {
  protected name = '';
  protected email = '';
  protected message = '';
  protected isSending = false;
  protected successMessage = '';
  protected errorMessage = '';

  // Replace these placeholders with values from your EmailJS Dashboard
  // Email Services → Service ID
  private readonly serviceId = 'service_abc103';
  // Email Templates → Template ID
  private readonly templateId = 'template_a9otrji';
  // Account → Public Key
  private readonly publicKey = 'b8UCtfaLaMg2Luhsx';

  sendEmail(form: NgForm) {
    if (!this.name || !this.email || !this.message || this.isSending) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';
    this.isSending = true;

    const templateParams = {
      // These keys must match your EmailJS template variables exactly
      name: this.name,
      email: this.email,
      message: this.message,
    };

    emailjs
      .send(this.serviceId, this.templateId, templateParams, this.publicKey)
      .then((result) => {
        console.log('Email sent:', result);

        this.successMessage = 'Message sent successfully!';
        this.errorMessage = '';

        // IMPORTANT: reset the form using Angular form API
        form.resetForm();

        // stop loading state
        this.isSending = false;
      })
      .catch((error) => {
        console.error('Email error:', error);

        this.errorMessage = 'Something went wrong. Please try again.';
        this.isSending = false;
      });
  }
}
