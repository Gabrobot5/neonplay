import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LoginPageComponent } from './pages/login-page/login-page';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginPageComponent },
  { path: '**', redirectTo: '' }
];
