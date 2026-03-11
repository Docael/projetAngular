import { Routes } from '@angular/router';
import { DashboardComponent } from './fixtures/dashboard/dashboard.component';
import { DemandeRvComponent } from './fixtures/demande-rv/demande-rv.component';
import { FormDemandeComponent } from './fixtures/demande-rv/form-demande/form-demande.component';
import { ListDemandeComponent } from './fixtures/demande-rv/list-demande/list-demande.component';


export const routes: Routes = [
  {
	path: 'dash',
	component: DashboardComponent
  },
  {
	path: 'drv',
	component: DemandeRvComponent
  },
  {
    path: 'form-demande',
    component: FormDemandeComponent
  },
  {
    path: 'list-demande',
    component: ListDemandeComponent
  },
  {
        path: '',
        redirectTo: 'dash',
        pathMatch: 'full'
  }


];
