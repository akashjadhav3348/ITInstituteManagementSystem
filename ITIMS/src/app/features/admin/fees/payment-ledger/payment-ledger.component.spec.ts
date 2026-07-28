import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentLedgerComponent } from './payment-ledger.component';

describe('PaymentLedgerComponent', () => {
  let component: PaymentLedgerComponent;
  let fixture: ComponentFixture<PaymentLedgerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentLedgerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentLedgerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
