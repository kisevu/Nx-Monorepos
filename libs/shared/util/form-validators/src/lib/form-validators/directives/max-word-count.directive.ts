import { Directive, Input } from '@angular/core';
import { AbstractControl, Validator, ValidationErrors, NG_VALIDATORS, NG_ASYNC_VALIDATORS } from '@angular/forms';
import { Observable } from 'rxjs';

@Directive({
  selector: '[amedaMonorepoProjectsMaxWordCount]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: MaxWordCountDirective, multi: true }
  ]
})
export class MaxWordCountDirective implements Validator {
  @Input('amedaMonorepoProjectsMaxWordCount') maxWords = 1;

  validate(control: AbstractControl): ValidationErrors | null {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    const wordCount = value ? value.split(/\s+/).length : 0;

    return wordCount > this.maxWords
      ? { amedaMonorepoProjectsMaxWordCount: { count: wordCount, max: this.maxWords } }
      : null;
  }
}

/*
Async Validations with custom validators.
They work the same as the custom validators with key differences being:
  - Different providers.
  - We need to return Promise / Observable  with either null or ValidationErrors object.
*/


@Directive({
  selector: '[async-directive-lib]',
  standalone: true,
  providers: [
    { provide: NG_ASYNC_VALIDATORS, useExisting: AsyncMaxWordCountDirective, multi: true }
  ]
})
export class AsyncMaxWordCountDirective implements Validator {
  @Input('amedaMonorepoProjectsMaxWordCount') maxWords = 1;

  validate(control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    const wordCount = value ? value.split(/\s+/).length : 0;

    return Promise.resolve(
      wordCount > this.maxWords
        ? { 'async-directive-lib': { count: wordCount, max: this.maxWords } }
        : null
    );
  }
}
