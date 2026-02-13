import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {

  email = '';
  password = '';
  captcha = '';
  userCaptcha = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.captcha = '';
    for (let i = 0; i < 6; i++) {
      this.captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  login() {
    const student = JSON.parse(localStorage.getItem('student') || '{}');

    if (this.userCaptcha !== this.captcha) {
      alert('Invalid Captcha');
      this.generateCaptcha();
      return;
    }

    if (this.email === student.email && this.password === student.password) {
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid Credentials');
    }
  }
}
