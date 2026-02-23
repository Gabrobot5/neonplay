import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { User, UserModel, LoginCredentials, RegisterData } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;
  private users: User[] = [];

  constructor() {
    const savedUsers = localStorage.getItem('neonplay_users');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    }
  }

  login(credentials: LoginCredentials): Observable<User> {
    return of(credentials).pipe(
      delay(1000),
      map((creds: LoginCredentials) => {
        const user = this.users.find(u =>
          u.email === creds.email && u.password === creds.password
        );
        if (user) {
          this.currentUser = user;
          if (creds.remember) {
            localStorage.setItem('neonplay_current_user', JSON.stringify(user));
          }
          return user;
        } else {
          throw new Error('Credenciais inválidas');
        }
      })
    );
  }

  register(data: RegisterData): Observable<User> {
    return of(data).pipe(
      delay(1000),
      map((regData: RegisterData) => {
        const existingUser = this.users.find(u => u.email === regData.email);
        if (existingUser) {
          throw new Error('Email já cadastrado');
        }
        const newUser: User = new UserModel(
          regData.email,
          regData.name,
          regData.password,
          false,
          this.users.length + 1
        );
        this.users.push(newUser);
        localStorage.setItem('neonplay_users', JSON.stringify(this.users));
        return newUser;
      })
    );
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('neonplay_current_user');
  }

  getCurrentUser(): User | null {
    if (!this.currentUser) {
      const saved = localStorage.getItem('neonplay_current_user');
      if (saved) {
        this.currentUser = JSON.parse(saved);
      }
    }
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  validateEmail(email: string): boolean {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

  validatePassword(password: string): boolean {
    return password.length >= 6;
  }

  validateStrongPassword(password: string): { valid: boolean; score: number; message: string } {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    const messages = ['FRACA', 'RAZOÁVEL', 'BOA', 'FORTE'];
    const message = score > 0 ? messages[score - 1] : '';
    return { valid: score >= 2, score, message };
  }
}
