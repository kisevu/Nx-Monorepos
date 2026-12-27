import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighlightDirective } from './highlight.directive';

@Component({
  standalone: true,
  imports: [HighlightDirective],
  template: '<p [amedaMonorepoProjectsHighlight]="color">Highlighted</p>',
})
class TestHostComponent {
  color = 'lightblue';
}

describe('HighlightDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should apply the input color and update when it changes', () => {
    const paragraph = fixture.nativeElement.querySelector('p') as HTMLElement;

    expect(paragraph.style.backgroundColor).toBe('lightblue');

    fixture.componentInstance.color = 'gold';
    fixture.detectChanges();

    expect(paragraph.style.backgroundColor).toBe('gold');
  });
});
