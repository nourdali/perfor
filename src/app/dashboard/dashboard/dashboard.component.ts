import { Component, OnInit } from '@angular/core';

interface StatCard {
  icon: string;
  title: string;
  value: string | number;
  change?: string;
  trend?: 'positive' | 'negative' | 'neutral';
}

interface Activity {
  id: number;
  type: string;
  description: string;
  timestamp: Date;
  user: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: StatCard[] = [
    {
      icon: 'fas fa-users',
      title: 'Total Employees',
      value: 150,
      change: '+5% from last month',
      trend: 'positive'
    },
    {
      icon: 'fas fa-tasks',
      title: 'Active Tasks',
      value: 48,
      change: '12 due this week',
      trend: 'neutral'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Avg Performance',
      value: '87%',
      change: '+3% this quarter',
      trend: 'positive'
    },
    {
      icon: 'fas fa-trophy',
      title: 'Top Performers',
      value: 12,
      change: 'This month',
      trend: 'neutral'
    }
  ];

  recentActivities: Activity[] = [];

  constructor() {
    this.generateMockActivities();
  }

  ngOnInit(): void {
    // In a real application, you would fetch this data from your backend
  }

  private generateMockActivities(): void {
    this.recentActivities = [
      {
        id: 1,
        type: 'task',
        description: 'New task assigned: Project Review',
        timestamp: new Date(),
        user: 'John Doe'
      },
      {
        id: 2,
        type: 'performance',
        description: 'Performance review completed',
        timestamp: new Date(Date.now() - 3600000),
        user: 'Jane Smith'
      },
      {
        id: 3,
        type: 'voting',
        description: 'Weekly vote submitted',
        timestamp: new Date(Date.now() - 7200000),
        user: 'Mike Johnson'
      }
    ];
  }

  onSearch(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value;
    // Implement search functionality
    console.log('Searching for:', searchTerm);
  }

  onNotificationClick(): void {
    // Implement notification handling
    console.log('Notifications clicked');
  }

  onProfileClick(): void {
    // Implement profile menu handling
    console.log('Profile clicked');
  }
}
