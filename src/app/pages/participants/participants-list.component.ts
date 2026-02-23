import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-participants-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatTableModule,
    MatChipsModule,
  ],
  template: `
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Participants</h1>
      <p class="text-gray-600 mt-2">Manage study participants and track enrollment status.</p>
    </div>

    <mat-card>
      <mat-card-header class="flex justify-between items-center">
        <mat-card-title>Participant Directory</mat-card-title>
        <button mat-raised-button color="primary">
          <mat-icon>person_add</mat-icon>
          Add Participant
        </button>
      </mat-card-header>
      <mat-card-content>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div *ngFor="let participant of participants" class="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <div class="flex items-start justify-between mb-3">
              <div>
                <h3 class="font-semibold text-gray-900">{{ participant.name }}</h3>
                <p class="text-sm text-gray-600">ID: {{ participant.id }}</p>
              </div>
              <mat-chip [ngClass]="'status-' + participant.status">
                {{ participant.status | titlecase }}
              </mat-chip>
            </div>
            <div class="space-y-2 text-sm mb-4">
              <p><span class="font-medium">Trial:</span> {{ participant.trial }}</p>
              <p><span class="font-medium">Age:</span> {{ participant.age }}</p>
              <p><span class="font-medium">Enrolled:</span> {{ participant.enrolledDate }}</p>
            </div>
            <div class="flex gap-2">
              <button mat-button>View</button>
              <button mat-button>Edit</button>
            </div>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host ::ng-deep {
      .status-active {
        background-color: rgba(16, 185, 129, 0.2);
        color: #10b981;
      }
      .status-inactive {
        background-color: rgba(107, 114, 128, 0.2);
        color: #6b7280;
      }
    }
  `]
})
export class ParticipantsListComponent {
  participants = [
    {
      id: 'P001',
      name: 'John Smith',
      age: 45,
      status: 'active',
      trial: 'Phase III Diabetes Study',
      enrolledDate: 'Jan 20, 2024'
    },
    {
      id: 'P002',
      name: 'Sarah Johnson',
      age: 52,
      status: 'active',
      trial: 'Phase III Diabetes Study',
      enrolledDate: 'Jan 25, 2024'
    },
    {
      id: 'P003',
      name: 'Michael Chen',
      age: 38,
      status: 'inactive',
      trial: 'Hypertension Treatment',
      enrolledDate: 'Feb 01, 2024'
    },
  ];
}
