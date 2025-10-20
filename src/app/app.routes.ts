import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { APP_ROUTES } from '../routes/ROUTES';
import { EventsComponent } from './events/events.component';

export const routes: Routes = [
  { 
    path: APP_ROUTES.HOME, 
    component: LayoutComponent,
    children: [
      { 
        path: APP_ROUTES.EVENTS, 
        component: EventsComponent
      },
    ]
  },
];
