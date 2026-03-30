import { Routes } from '@angular/router';
import { TechListComponent } from './features/tech-list/tech-list';
import { ProductDetailsComponent } from './features/product-details/product-details';
import { NotFoundComponent } from './core/pages/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    component: TechListComponent
  },
  {
    path: 'product/:id',
    component: ProductDetailsComponent
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];
