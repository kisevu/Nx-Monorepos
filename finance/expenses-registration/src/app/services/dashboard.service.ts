import { Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';
import { Permission } from '../pages/dashboard/dashboard.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {

  private readonly permissions: Permission[] = [
    { id: 1, name: 'Admin', role: 'admin' },
    { id: 2, name: 'Supervisor I', role: 'super-supervisor' },
    { id: 3, name: 'Supervisor II', role: 'supervisor'}
  ];

  getPermissions(): Observable<Permission[]> {
    return of(this.permissions).pipe(delay(300));
  }

  getPermission(id: Number): Observable<Permission> {
    const permission = this.permissions.find(perm => perm.id === id);
    return permission ? of(permission).pipe(delay(300))
      : throwError(() => new Error(`Permission ${id} could not be found.`));
  }
}
