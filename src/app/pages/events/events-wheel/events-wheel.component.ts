import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-events-wheel',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './events-wheel.component.html',
  styleUrls: ['./events-wheel.component.css']
})
export class EventsWheelComponent {
  @ViewChild('wheel') wheel!: ElementRef<HTMLDivElement>;
  selectedNumber: number | null = null;
  spinning = false;
  errorMessage = '';

  sectors = Array.from({ length: 10 }, (_, i) => i + 1);

  spinWheel() {
    const number = this.selectedNumber;
    if (number === null || number < 1 || number > 10) {
      this.errorMessage = 'Sector not found! Enter a number between 1 and 10';
      return;
    }

    this.errorMessage = '';
    this.spinning = true;

    const targetDegree = 360 * 5 + (360 / 10) * (number - 1);

    const wheelEl = this.wheel.nativeElement;
    wheelEl.style.transition = 'transform 3s ease-out';
    wheelEl.style.transform = `rotate(${targetDegree}deg)`;

    setTimeout(() => {
      this.spinning = false;
      wheelEl.style.transition = 'none';
      wheelEl.style.transform = `rotate(${(360 / 10) * (number - 1)}deg)`;
    }, 3100);
  }
}
