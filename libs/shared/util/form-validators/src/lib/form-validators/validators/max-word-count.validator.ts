import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function maxWordCountValidator(maxWords: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    const wordCount = value ? value.split(/\s+/).length : 0;

    return wordCount > maxWords
      ? { amedaMonorepoProjectsMaxWordCount: { count: wordCount, max: maxWords } }
      : null;
  };
}
