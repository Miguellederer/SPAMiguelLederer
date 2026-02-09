import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './app/pages/login/login.component';
import { InversionistasComponent } from './app/pages/inversionistas/inversionistas.component';


const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'inversionistas', component: InversionistasComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
