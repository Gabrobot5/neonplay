import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LoginPageComponent } from './pages/login-page/login-page';
import { ProductsComponent } from './pages/products/products';
import { ProductFormComponent } from './pages/product-form/product-form';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginPageComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'products/new', component: ProductFormComponent },
  { path: 'products/edit/:id', component: ProductFormComponent },
  { path: '**', redirectTo: '' }
];
