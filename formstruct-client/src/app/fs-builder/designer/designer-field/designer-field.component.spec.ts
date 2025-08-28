import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignerFieldComponent } from './designer-field.component';

describe('DesignerFieldComponent', () => {
  let component: DesignerFieldComponent;
  let fixture: ComponentFixture<DesignerFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignerFieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignerFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
