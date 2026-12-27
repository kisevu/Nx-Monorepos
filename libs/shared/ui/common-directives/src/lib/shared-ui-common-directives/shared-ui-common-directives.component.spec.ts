import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharedUiCommonDirectivesComponent } from './shared-ui-common-directives.component';

describe('SharedUiCommonDirectivesComponent', () => {
  let component: SharedUiCommonDirectivesComponent;
  let fixture: ComponentFixture<SharedUiCommonDirectivesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedUiCommonDirectivesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SharedUiCommonDirectivesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
