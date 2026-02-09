import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { InversionistasComponent } from './pages/inversionistas/inversionistas.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'inversionistas', component: InversionistasComponent }
];
