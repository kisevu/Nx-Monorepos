import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Router } from '@angular/router';
import { Permission } from '../pages/dashboard/dashboard.model';
import { DashboardService } from '../services/dashboard.service';
import { catchError, EMPTY } from 'rxjs';

export const dashboardPermissionsResolver: ResolveFn<Permission[]> =
  () => inject(DashboardService).getPermissions();


export const permissionResolver: ResolveFn<Permission> =
  (route: ActivatedRouteSnapshot) => {
    const router = inject(Router);
    const id = Number(route.paramMap.get('id'));

    return inject(DashboardService).getPermission(id)
      .pipe(
        catchError(() => {
          router.navigate(['/dashboard']);
          return EMPTY;
        })
      )
}
