import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DemandeRvComponent } from './demande-rv/demande-rv.component';
import { FormDemandeComponent } from './demande-rv/form-demande/form-demande.component';
import { ListDemandeComponent } from './demande-rv/list-demande/list-demande.component';

export const PRIVATE_ROUTES: Routes = [
  { path: 'dash', component: DashboardComponent },
  { path: 'drv', component: DemandeRvComponent },
  { path: 'form-demande', component: FormDemandeComponent },
  { path: 'list-demande', component: ListDemandeComponent },
  { path: '', redirectTo: 'dash', pathMatch: 'full' }
]