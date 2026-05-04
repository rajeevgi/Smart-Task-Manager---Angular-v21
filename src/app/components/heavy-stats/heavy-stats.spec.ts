import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeavyStats } from './heavy-stats';

describe('HeavyStats', () => {
  let component: HeavyStats;
  let fixture: ComponentFixture<HeavyStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeavyStats],
    }).compileComponents();

    fixture = TestBed.createComponent(HeavyStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
