import { Injectable } from "@angular/core";
import { User } from "../model/user.model";
import { delay, Observable, of, throwError } from "rxjs";


@Injectable({ providedIn: 'root' })
export class UserService {


  private readonly users: User [] = [
    { id: 1, name: 'Judith', email: 'judy@gmail.com', role: 'admin' },
    { id: 2, name: 'Lindoe', email: 'lindoe@gmail.com', role: 'editor' },
    { id: 3, name: 'Kevin', email: 'kevin@gmail.com', role: 'viewer' }
  ];

  getUsers(): Observable<User[]> {
    return of(this.users).pipe(delay(300));
  }

  getUser(id: number): Observable<User> {
    const user = this.users.find(u => u.id === id);
    return user
      ? of(user).pipe(delay(300))
      : throwError(() => new Error(`User ${id} could not be found.`));
  }


}
