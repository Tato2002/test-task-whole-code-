import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventsWheelComponent } from './events-wheel/events-wheel.component';


type WeekType = 'I' | 'II' | 'III' | 'IV';

interface LeaderboardItem {
  customerId: number;
  loginName: string;
  place: number;
  week: WeekType;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, EventsWheelComponent],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {
  leaderboard: LeaderboardItem[] = [];
  filteredLeaderboard: LeaderboardItem[] = [];
  activeFilter: WeekType | 'ALL' = 'ALL';
  weeks: (WeekType | 'ALL')[] = ['ALL', 'I', 'II', 'III', 'IV'];

  ngOnInit(): void {
    this.generateLeaderboard();
    this.filteredLeaderboard = [...this.leaderboard];
  }

  generateLeaderboard() {
    const weekTypes: WeekType[] = ['I', 'II', 'III', 'IV'];
    const itemsPerWeek = 10;
    const totalItems = itemsPerWeek * weekTypes.length;

    this.leaderboard = Array.from({ length: totalItems }, (_, i) => {
      const week = weekTypes[Math.floor(Math.random() * weekTypes.length)];
      return {
        customerId: Math.floor(Math.random() * 10000),
        loginName: `user${i + 1}`,
        place: i + 1,
        week
      };
    });
  }

  filterWeek(week: WeekType | 'ALL') {
    this.activeFilter = week;
    if (week === 'ALL') {
      this.filteredLeaderboard = [...this.leaderboard];
    } else {
      this.filteredLeaderboard = this.leaderboard.filter(item => item.week === week);
    }
  }
}
