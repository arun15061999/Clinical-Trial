import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';

interface StatCard {
  title: string;
  value: number;
  unit: string;
  icon: string;
  color: string;
  trend?: number;
}

interface RecentTrial {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'pending';
  participants: number;
  startDate: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressBarModule,
    MatChipsModule,
    RouterModule,
  ],
  template: `
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-600 mt-2">Welcome back! Here's your clinical trial overview.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <mat-card *ngFor="let stat of stats" class="stat-card hover:shadow-lg transition-shadow">
        <mat-card-content class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">{{ stat.title }}</p>
            <p class="text-3xl font-bold mt-2" [class]="'text-' + stat.color">
              {{ stat.value }}
              <span class="text-lg">{{ stat.unit }}</span>
            </p>
            <p *ngIf="stat.trend" class="text-sm mt-2" [class]="stat.trend > 0 ? 'text-green-600' : 'text-red-600'">
              {{ stat.trend > 0 ? '↑' : '↓' }} {{ Math.abs(stat.trend) }}% from last month
            </p>
          </div>
          <div [class]="'p-3 rounded-lg bg-' + stat.color + '/10'">
            <mat-icon [class]="'text-' + stat.color">{{ stat.icon }}</mat-icon>
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <!-- Recent Trials Section -->
    <mat-card class="mb-8">
      <mat-card-header>
        <mat-card-title class="flex justify-between items-center">
          <span>Recent Trials</span>
          <button mat-button routerLink="/trials">View All</button>
        </mat-card-title>
      </mat-card-header>

      <mat-card-content>
        <div class="space-y-4">
          <div *ngFor="let trial of recentTrials" class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">{{ trial.name }}</h3>
              <p class="text-sm text-gray-600">{{ trial.participants }} participants • Started {{ trial.startDate }}</p>
            </div>
            <mat-chip-set aria-label="Trial status">
              <mat-chip [ngClass]="'status-' + trial.status">
                {{ trial.status | titlecase }}
              </mat-chip>
            </mat-chip-set>
            <button mat-icon-button matTooltip="View details">
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      </mat-card-content>
    </mat-card>

    <!-- Activity Chart Placeholder -->
    <mat-card>
      <mat-card-header>
        <mat-card-title>Enrollment Trend</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="flex flex-col space-y-4">
          <div *ngFor="let item of activityData" class="flex items-center gap-4">
            <span class="text-sm font-medium w-20">{{ item.month }}</span>
            <mat-progress-bar mode="determinate" [value]="item.value" class="flex-1"></mat-progress-bar>
            <span class="text-sm font-semibold w-12 text-right">{{ item.value }}%</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host ::ng-deep {
      .stat-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .stat-card mat-card-content p {
        color: white !important;
      }

      .text-blue { color: #3b82f6; }
      .text-green { color: #10b981; }
      .text-orange { color: #f59e0b; }
      .text-red { color: #ef4444; }

      .bg-blue\/10 { background-color: rgba(59, 130, 246, 0.1); }
      .bg-green\/10 { background-color: rgba(16, 185, 129, 0.1); }
      .bg-orange\/10 { background-color: rgba(245, 158, 11, 0.1); }
      .bg-red\/10 { background-color: rgba(239, 68, 68, 0.1); }

      .status-active {
        background-color: rgba(16, 185, 129, 0.2);
        color: #10b981;
      }

      .status-pending {
        background-color: rgba(245, 158, 11, 0.2);
        color: #f59e0b;
      }

      .status-completed {
        background-color: rgba(107, 114, 128, 0.2);
        color: #6b7280;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  Math = Math;

  stats: StatCard[] = [
    { title: 'Active Trials', value: 12, unit: '', icon: 'trending_up', color: 'blue', trend: 5 },
    { title: 'Total Participants', value: 847, unit: '', icon: 'people', color: 'green', trend: 12 },
    { title: 'Enrollment Rate', value: 87, unit: '%', icon: 'percent', color: 'orange', trend: -3 },
    { title: 'Completion Rate', value: 92, unit: '%', icon: 'check_circle', color: 'red', trend: 8 },
  ];

  recentTrials: RecentTrial[] = [
    {
      id: '1',
      name: 'Phase III Diabetes Study',
      status: 'active',
      participants: 256,
      startDate: 'Jan 15, 2024',
    },
    {
      id: '2',
      name: 'Hypertension Treatment Trial',
      status: 'active',
      participants: 189,
      startDate: 'Feb 20, 2024',
    },
    {
      id: '3',
      name: 'COVID-19 Vaccine Efficacy',
      status: 'completed',
      participants: 402,
      startDate: 'Sep 10, 2023',
    },
  ];

  activityData = [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 62 },
    { month: 'Mar', value: 58 },
    { month: 'Apr', value: 75 },
    { month: 'May', value: 88 },
    { month: 'Jun', value: 92 },
  ];

  ngOnInit(): void {
    // Load data from service
  }
}
