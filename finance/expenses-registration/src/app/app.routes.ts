import { Route } from '@angular/router';
import { ExpensesOverviewPageComponent } from './pages/expenses-overview-page.component';
import { PlayListComponent } from './pages/list/PlayList/PlayList.component';
import { NotFoundComponent } from './pages/error/NotFound.component';
import { UserComponent } from './pages/users/User.component';
import { userResolver, usersResolver } from './resolvers/user.resolver';
import { UserDetailComponent } from './pages/users/details/user-detail.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { dashboardPermissionsResolver, permissionResolver } from './resolvers/dashboard.resolver';
import { DashboardDetailsComponent } from './pages/dashboard/details/dashboard-details.component';
import { NgtemplateNgcontainerComponent } from './pages/ngTemplateNgContainer/ngtemplateNgcontainer.component';

export const appRoutes: Route[] = [
  {
    path: 'expenses-overview',
    component: ExpensesOverviewPageComponent,
    title: 'Expenses Overview Page',
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/dummy/admin/admin.component'),
    loadChildren: () =>
      import('./pages/dummy/admin/admin.routes').then(
        (module) => module.adminRoutes
      ),
    title: 'Admin Dashboard',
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

  // With this lazy loaded route it requires that the component is exported with default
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

  {
    path: 'playlist',
    component: PlayListComponent,
    outlet: 'sidebar'
  },



  // http://localhost:4200/(sidebar:playlist)
  // routing auxiliary routes inside your Typescript file is as shown below
  // this.router.navigate(['path',{outlets: {sidebar: 'path'}}]);

  //In template here is the syntax
  //[routerLink] = "['path', { outlets: { sidebar: 'path'}}]"

  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/expenses-overview'
  },

   {
    path: 'users',
    component: UserComponent,
     resolve: { users: usersResolver }
  },

  {
    path: 'users/:id',
    component: UserDetailComponent,
     resolve: { user: userResolver }
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { caption: 'Dashboard caption' },
    resolve: { permissions: dashboardPermissionsResolver },
  },
  {
    path: 'dashboard/:id',
    component: DashboardDetailsComponent,
    resolve: {permission: permissionResolver}
  },
  {
    path: 'template',
    component: NgtemplateNgcontainerComponent
  },

  //Fallback routes
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Route Not Found'
  },

];
