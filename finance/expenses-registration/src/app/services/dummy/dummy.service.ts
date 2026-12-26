import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
export class DummyService {

  constructor() { }

  getName(): Observable<string>{
    return of('Kevin').pipe(delay(300));
  }
}
