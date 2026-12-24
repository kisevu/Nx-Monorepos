import { inject } from "@angular/core";
import { ActivatedRouteSnapshot,ResolveFn, Router } from '@angular/router';
import { User } from "../model/user.model";
import { UserService } from "../services/user.service";
import { catchError, EMPTY, of } from "rxjs";


export const usersResolver: ResolveFn<User[]> =
  () => inject(UserService).getUsers();



export const userResolver: ResolveFn<User> =
  ( route: ActivatedRouteSnapshot) => {
    const router = inject(Router);
    const id = Number(route.paramMap.get('id'));

    return inject(UserService).getUser(id).pipe(
      catchError(() => {
        router.navigate(['/users']);
        return EMPTY;
      })
    )
}
