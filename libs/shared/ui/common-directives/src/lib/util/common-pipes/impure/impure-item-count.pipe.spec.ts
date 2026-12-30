import { ImpureItemCountPipe } from './impure-item-count.pipe';

describe('ImpureItemCountPipe', () => {
  it('create an instance', () => {
    const pipe = new ImpureItemCountPipe();
    expect(pipe).toBeTruthy();
  });
});
