import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsEx } from './forms-ex';

describe('FormsEx', () => {
  let component: FormsEx;
  let fixture: ComponentFixture<FormsEx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsEx],
    }).compileComponents();

    fixture = TestBed.createComponent(FormsEx);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
