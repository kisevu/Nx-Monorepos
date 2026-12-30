import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IfFalseDirective } from './IfFalse.directive';

@Component({
  standalone: true,
  imports: [IfFalseDirective],
  template:
    '<p *amedaMonorepoProjectsIfFalse="shouldHide">Visible when false</p>',
})
class TestHostComponent {
  shouldHide = true;
}

describe('IfFalseDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('renders the template only when its condition is false', () => {
    expect(fixture.nativeElement.querySelector('p')).toBeNull();

    fixture.componentInstance.shouldHide = false;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('p').textContent).toContain(
      'Visible when false'
    );

    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('p')).toHaveLength(1);

    fixture.componentInstance.shouldHide = true;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('p')).toBeNull();
  });
});
