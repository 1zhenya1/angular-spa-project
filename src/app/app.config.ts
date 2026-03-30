import { provideRouter } from '@angular/router';
import { TechListComponent } from './features/tech-list/tech-list';
import { ProductDetailsComponent } from './features/product-details/product-details';

export const appConfig = {
  providers: [
    provideRouter([
      { path: '', component: TechListComponent },
      { path: 'product/:name', component: ProductDetailsComponent }
    ])
  ]
};
