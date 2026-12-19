import { Route } from '@angular/router';
import { ExpensesOverviewPageComponent } from './pages/expenses-overview-page.component';

export const appRoutes: Route[] = [
  {
    path: 'expenses-overview',
    component: ExpensesOverviewPageComponent,
    title: 'Expenses Overview Page',
  },

  // Below are lazy loading routes
  {
    path: 'expenses-approval',
    loadComponent: () =>
      import('./pages/expenses-approval-page.component').then(
        (module) => module.ExpensesApprovalPageComponent
      ),
    title: 'Expenses Approval Page',
  },

  // With this lazay loaded route it requires that the component is exported with default
  {
    path: 'playground',
    loadComponent: () => import('./pages/dummy/playground.component'),
    title: 'Playground practice',
  },

  //Auxiliary route ( mini-browser window )
  //Auxiliary routes are also known as named-routes / secondary routes
  //It maps to an outlet with a name.  i.e <router-outlet name="sidebar">
  //Auxiliary routes can be as many as you'd prefer but with different names,and they behave like primary routes
  //Used for sidebars, modals, chat panels, help content, and shopping carts

  // {
  //   path: 'playlist',
  //   component: PlayListComponent,
  //   outlet: 'playlist'
  // },
];
