import { Routes } from '@angular/router';
import { PrivateComponent } from './fixtures/private/private.component';
import { PublicComponent } from './fixtures/public/public.component';

import { PRIVATE_ROUTES } from './fixtures/private/private.routes';
import { PUBLIC_ROUTES } from './fixtures/public/public.routes';

export const routes: Routes = [

  {
    path: 'public',
    component: PublicComponent,
    children: PUBLIC_ROUTES
  },

  {
    path: 'private',
    component: PrivateComponent,
    children: PRIVATE_ROUTES
  },

  {
    path: '',
    redirectTo: '/public',
    pathMatch: 'full'
  }

];