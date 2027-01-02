import { FormControl } from '@angular/forms';
import { MaxWordCountDirective } from './max-word-count.directive';
import { maxWordCountValidator } from '../validators/max-word-count.validator';

describe('MaxWordCountDirective', () => {
  it('should create an instance', () => {
    const directive = new MaxWordCountDirective();
    expect(directive).toBeTruthy();
  });

  it('counts words separated by repeated spaces and tabs', () => {
    const directive = new MaxWordCountDirective();
    directive.maxWords = 2;

    expect(directive.validate(new FormControl('one   two\tthree'))).toEqual({
      amedaMonorepoProjectsMaxWordCount: { count: 3, max: 2 },
    });
  });

  it('treats whitespace-only values as empty', () => {
    const directive = new MaxWordCountDirective();

    expect(directive.validate(new FormControl(' \t\n '))).toBeNull();
  });

  it('exposes the same rule as a reactive-form validator function', () => {
    expect(maxWordCountValidator(2)(new FormControl('one two three'))).toEqual({
      amedaMonorepoProjectsMaxWordCount: { count: 3, max: 2 },
    });
  });
});
