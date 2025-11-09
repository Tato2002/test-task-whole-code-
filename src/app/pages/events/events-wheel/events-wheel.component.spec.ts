import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsWheelComponent } from './events-wheel.component';

describe('EventsWheelComponent', () => {
  let component: EventsWheelComponent;
  let fixture: ComponentFixture<EventsWheelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventsWheelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventsWheelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
