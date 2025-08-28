import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FsListComponent } from './fs-list.component';

describe('FsListComponent', () => {
  let component: FsListComponent;
  let fixture: ComponentFixture<FsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FsListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
