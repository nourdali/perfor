import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyVoteComponent } from './weekly-vote.component';

describe('WeeklyVoteComponent', () => {
  let component: WeeklyVoteComponent;
  let fixture: ComponentFixture<WeeklyVoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WeeklyVoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WeeklyVoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
