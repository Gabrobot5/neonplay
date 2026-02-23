import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginComponent } from '../../components/login/login';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginComponent],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.css']
})
export class LoginPageComponent {
  constructor(private router: Router) {}

  closeLogin(): void {
    this.router.navigate(['/']);
  }

  switchToRegister(): void {
    console.log('Switching to register tab');
  }
}
