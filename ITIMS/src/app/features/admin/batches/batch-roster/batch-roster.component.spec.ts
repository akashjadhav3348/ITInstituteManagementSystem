import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatchRosterComponent } from './batch-roster.component';

describe('BatchRosterComponent', () => {
  let component: BatchRosterComponent;
  let fixture: ComponentFixture<BatchRosterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchRosterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BatchRosterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
