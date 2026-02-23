import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressBarModule,
    MatTabsModule,
  ],
  template: `
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Reports</h1>
      <p class="text-gray-600 mt-2">Generate and download trial reports and analytics.</p>
    </div>

    <mat-tab-group>
      <!-- Summary Tab -->
      <mat-tab label="Summary">
        <ng-template mat-tab-label>
          <mat-icon class="mr-2">summarize</mat-icon>
          Summary
        </ng-template>

        <div class="mt-6 space-y-6">
          <mat-card>
            <mat-card-header>
              <mat-card-title>Trial Summary</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 class="font-semibold mb-3">Key Metrics</h4>
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span>Total Trials</span>
                      <span class="font-bold">12</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Active Trials</span>
                      <span class="font-bold">8</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Total Participants</span>
                      <span class="font-bold">1,247</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Avg Enrollment %</span>
                      <span class="font-bold">78%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 class="font-semibold mb-3">Status Breakdown</h4>
                  <div class="space-y-3">
                    <div>
                      <div class="flex justify-between mb-1 text-sm">
                        <span>Active</span>
                        <span>67%</span>
                      </div>
                      <mat-progress-bar mode="determinate" [value]="67" color="primary"></mat-progress-bar>
                    </div>
                    <div>
                      <div class="flex justify-between mb-1 text-sm">
                        <span>Completed</span>
                        <span>25%</span>
                      </div>
                      <mat-progress-bar mode="determinate" [value]="25" color="accent"></mat-progress-bar>
                    </div>
                    <div>
                      <div class="flex justify-between mb-1 text-sm">
                        <span>Paused</span>
                        <span>8%</span>
                      </div>
                      <mat-progress-bar mode="determinate" [value]="8" color="warn"></mat-progress-bar>
                    </div>
                  </div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </mat-tab>

      <!-- Analytics Tab -->
      <mat-tab label="Analytics">
        <ng-template mat-tab-label>
          <mat-icon class="mr-2">analytics</mat-icon>
          Analytics
        </ng-template>

        <div class="mt-6">
          <mat-card>
            <mat-card-header>
              <mat-card-title>Enrollment Analytics</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="p-8 text-center text-gray-500">
                <mat-icon class="text-5xl opacity-50">analytics</mat-icon>
                <p class="mt-4">Analytics charts would be displayed here</p>
                <p class="text-sm">Integration with charting library (e.g., Chart.js, Recharts)</p>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </mat-tab>

      <!-- Export Tab -->
      <mat-tab label="Export">
        <ng-template mat-tab-label>
          <mat-icon class="mr-2">download</mat-icon>
          Export
        </ng-template>

        <div class="mt-6 space-y-4">
          <mat-card>
            <mat-card-header>
              <mat-card-title>Export Reports</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="space-y-4">
                <div class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div class="flex justify-between items-center">
                    <div>
                      <h4 class="font-semibold">Trial Summary Report</h4>
                      <p class="text-sm text-gray-600">All trials overview</p>
                    </div>
                    <button mat-raised-button color="primary">
                      <mat-icon>download</mat-icon>
                      PDF
                    </button>
                  </div>
                </div>

                <div class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div class="flex justify-between items-center">
                    <div>
                      <h4 class="font-semibold">Enrollment Statistics</h4>
                      <p class="text-sm text-gray-600">Enrollment progress by trial</p>
                    </div>
                    <button mat-raised-button color="primary">
                      <mat-icon>download</mat-icon>
                      Excel
                    </button>
                  </div>
                </div>

                <div class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div class="flex justify-between items-center">
                    <div>
                      <h4 class="font-semibold">Participant Details</h4>
                      <p class="text-sm text-gray-600">Complete participant data</p>
                    </div>
                    <button mat-raised-button color="primary">
                      <mat-icon>download</mat-icon>
                      CSV
                    </button>
                  </div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </mat-tab>
    </mat-tab-group>
  `,
})
export class ReportsComponent {}
