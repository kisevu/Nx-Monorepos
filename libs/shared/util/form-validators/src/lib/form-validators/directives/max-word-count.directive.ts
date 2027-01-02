import { Directive, Input } from '@angular/core';
import { AbstractControl, Validator, ValidationErrors, NG_VALIDATORS } from '@angular/forms';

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
