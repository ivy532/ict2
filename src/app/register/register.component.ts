import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  captcha: string = '';
  userCaptcha: string = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {
    this.generateCaptcha();
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.captcha = '';
    for (let i = 0; i < 6; i++) {
      this.captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  register() {
    if (this.userCaptcha !== this.captcha) {
      alert('Invalid Captcha');
      this.generateCaptcha();
      return;
    }

    localStorage.setItem('student', JSON.stringify(this.registerForm.value));
    alert('Registration Successful');
    this.router.navigate(['/login']);
  }
}
