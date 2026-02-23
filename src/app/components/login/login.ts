import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() switchToRegister = new EventEmitter<void>();

  loginForm: FormGroup;
  registerForm: FormGroup;
  activeTab: 'login' | 'register' = 'login';
  isSubmitting = false;
  loginError = '';
  registerError = '';
  passwordStrength = { score: 0, message: '' };

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [false]
    });

    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      terms: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    this.registerForm.get('password')?.valueChanges.subscribe(
      (password: string) => this.checkPasswordStrength(password)
    );
  }

  setActiveTab(tab: 'login' | 'register'): void {
    this.activeTab = tab;
    this.loginError = '';
    this.registerError = '';
  }

  checkPasswordStrength(password: string): void {
    const result = this.authService.validateStrongPassword(password);
    this.passwordStrength = result;
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.isSubmitting = true;
    this.loginError = '';
    this.authService.login(this.loginForm.value).subscribe({
      next: (user: User) => {
        this.isSubmitting = false;
        this.close.emit();
      },
      error: (error: Error) => {
        this.loginError = error.message;
        this.isSubmitting = false;
      }
    });
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.isSubmitting = true;
    this.registerError = '';
    this.authService.register(this.registerForm.value).subscribe({
      next: (user: User) => {
        this.isSubmitting = false;
        this.setActiveTab('login');
      },
      error: (error: Error) => {
        this.registerError = error.message;
        this.isSubmitting = false;
      }
    });
  }

  togglePasswordVisibility(inputId: string): void {
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password';
    }
  }

  getStrengthBarColor(index: number): string {
    if (index <= this.passwordStrength.score) {
      const colors = ['var(--neon2)', 'orange', 'var(--neon3)', 'var(--neon)'];
      return colors[this.passwordStrength.score - 1] || 'var(--border)';
    }
    return 'var(--border)';
  }

  goBack(): void {
    this.close.emit();
  }

  switchToRegisterTab(): void {
    this.switchToRegister.emit();
  }

  switchToLoginTab(): void {
    this.setActiveTab('login');
  }
}
