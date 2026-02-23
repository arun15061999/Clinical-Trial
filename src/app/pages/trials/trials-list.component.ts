import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export interface Trial {
  id: string;
  name: string;
  phase: 'Phase I' | 'Phase II' | 'Phase III' | 'Phase IV';
  status: 'active' | 'completed' | 'paused' | 'pending';
  participants: number;
  startDate: string;
  endDate?: string;
  principal_investigator: string;
  disease_area: string;
  enrollment_goal: number;
}

@Component({
  selector: 'app-trials-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatPaginatorModule,
    MatSortModule,
    MatChipsModule,
    MatSelectModule,
    MatCardModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Clinical Trials</h1>
      <p class="text-gray-600 mt-2">Manage and monitor all active and completed trials.</p>
    </div>

    <!-- Filters & Search -->
    <mat-card class="mb-6">
      <mat-card-content class="flex flex-col md:flex-row gap-4">
        <mat-form-field class="flex-1">
          <mat-label>Search trials</mat-label>
          <input
            matInput
            placeholder="Search by name, disease area..."
            [(ngModel)]="searchTerm"
            (ngModelChange)="applyFilters()"
          />
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>

        <mat-form-field>
          <mat-label>Filter by Status</mat-label>
          <mat-select [(value)]="selectedStatus" (selectionChange)="applyFilters()">
            <mat-option value="">All Status</mat-option>
            <mat-option value="active">Active</mat-option>
            <mat-option value="completed">Completed</mat-option>
            <mat-option value="paused">Paused</mat-option>
            <mat-option value="pending">Pending</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field>
          <mat-label>Filter by Phase</mat-label>
          <mat-select [(value)]="selectedPhase" (selectionChange)="applyFilters()">
            <mat-option value="">All Phases</mat-option>
            <mat-option value="Phase I">Phase I</mat-option>
            <mat-option value="Phase II">Phase II</mat-option>
            <mat-option value="Phase III">Phase III</mat-option>
            <mat-option value="Phase IV">Phase IV</mat-option>
          </mat-select>
        </mat-form-field>

        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          New Trial
        </button>
      </mat-card-content>
    </mat-card>

    <!-- Trials Table -->
    <mat-card>
      <mat-card-content>
        <div *ngIf="isLoading" class="flex justify-center p-8">
          <mat-spinner diameter="50"></mat-spinner>
        </div>

        <div *ngIf="!isLoading">
          <table mat-table [dataSource]="dataSource" matSort class="w-full">
            <!-- ID Column -->
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef>ID</th>
              <td mat-cell *matCellDef="let element" class="font-mono text-sm">{{ element.id }}</td>
            </ng-container>

            <!-- Name Column -->
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Trial Name</th>
              <td mat-cell *matCellDef="let element">
                <span class="font-semibold">{{ element.name }}</span>
              </td>
            </ng-container>

            <!-- Phase Column -->
            <ng-container matColumnDef="phase">
              <th mat-header-cell *matHeaderCellDef>Phase</th>
              <td mat-cell *matCellDef="let element">
                <mat-chip [ngClass]="'phase-' + element.phase.replace(' ', '-').toLowerCase()">
                  {{ element.phase }}
                </mat-chip>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let element">
                <mat-chip [ngClass]="'status-' + element.status">
                  {{ element.status | titlecase }}
                </mat-chip>
              </td>
            </ng-container>

            <!-- Disease Area Column -->
            <ng-container matColumnDef="disease_area">
              <th mat-header-cell *matHeaderCellDef>Disease Area</th>
              <td mat-cell *matCellDef="let element">{{ element.disease_area }}</td>
            </ng-container>

            <!-- Participants Column -->
            <ng-container matColumnDef="participants">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Participants</th>
              <td mat-cell *matCellDef="let element">
                <div class="flex items-center gap-2">
                  <span class="font-semibold">{{ element.participants }}</span>
                  <span class="text-sm text-gray-500">/ {{ element.enrollment_goal }}</span>
                </div>
              </td>
            </ng-container>

            <!-- Start Date Column -->
            <ng-container matColumnDef="startDate">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Start Date</th>
              <td mat-cell *matCellDef="let element">{{ element.startDate }}</td>
            </ng-container>

            <!-- PI Column -->
            <ng-container matColumnDef="principal_investigator">
              <th mat-header-cell *matHeaderCellDef>Principal Investigator</th>
              <td mat-cell *matCellDef="let element">{{ element.principal_investigator }}</td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let element" class="text-center">
                <button mat-icon-button matTooltip="View Details">
                  <mat-icon>visibility</mat-icon>
                </button>
                <button mat-icon-button matTooltip="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button matTooltip="Delete">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="hover:bg-gray-50"></tr>
          </table>

          <!-- No Results -->
          <div *ngIf="dataSource.data.length === 0" class="p-8 text-center text-gray-500">
            <mat-icon class="text-5xl opacity-50 mb-4">search_off</mat-icon>
            <p class="text-lg">No trials found matching your filters.</p>
          </div>
        </div>

        <!-- Pagination -->
        <mat-paginator
          *ngIf="!isLoading && dataSource.data.length > 0"
          [pageSizeOptions]="[10, 25, 50, 100]"
          showFirstLastButtons
        ></mat-paginator>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host ::ng-deep {
      table {
        width: 100%;
      }

      th {
        background-color: #f3f4f6;
        font-weight: 600;
        color: #1f2937;
      }

      td {
        padding: 12px 16px;
      }

      .phase-phase-i {
        background-color: rgba(59, 130, 246, 0.2);
        color: #3b82f6;
      }

      .phase-phase-ii {
        background-color: rgba(168, 85, 247, 0.2);
        color: #a855f7;
      }

      .phase-phase-iii {
        background-color: rgba(16, 185, 129, 0.2);
        color: #10b981;
      }

      .phase-phase-iv {
        background-color: rgba(245, 158, 11, 0.2);
        color: #f59e0b;
      }

      .status-active {
        background-color: rgba(16, 185, 129, 0.2);
        color: #10b981;
      }

      .status-completed {
        background-color: rgba(107, 114, 128, 0.2);
        color: #6b7280;
      }

      .status-paused {
        background-color: rgba(245, 158, 11, 0.2);
        color: #f59e0b;
      }

      .status-pending {
        background-color: rgba(59, 130, 246, 0.2);
        color: #3b82f6;
      }
    }
  `]
})
export class TrialsListComponent implements OnInit {
  displayedColumns: string[] = [
    'id',
    'name',
    'phase',
    'status',
    'disease_area',
    'participants',
    'startDate',
    'principal_investigator',
    'actions'
  ];

  dataSource = new MatTableDataSource<Trial>([]);
  isLoading = false;

  searchTerm = '';
  selectedStatus = '';
  selectedPhase = '';

  allTrials: Trial[] = [
    {
      id: 'TRIAL-001',
      name: 'Phase III Diabetes Study',
      phase: 'Phase III',
      status: 'active',
      participants: 256,
      startDate: 'Jan 15, 2024',
      principal_investigator: 'Dr. Sarah Johnson',
      disease_area: 'Diabetes',
      enrollment_goal: 500,
    },
    {
      id: 'TRIAL-002',
      name: 'Hypertension Treatment Trial',
      phase: 'Phase II',
      status: 'active',
      participants: 189,
      startDate: 'Feb 20, 2024',
      principal_investigator: 'Dr. Michael Chen',
      disease_area: 'Cardiovascular',
      enrollment_goal: 300,
    },
    {
      id: 'TRIAL-003',
      name: 'COVID-19 Vaccine Efficacy',
      phase: 'Phase IV',
      status: 'completed',
      participants: 402,
      startDate: 'Sep 10, 2023',
      endDate: 'Apr 15, 2024',
      principal_investigator: 'Dr. Emily Rodriguez',
      disease_area: 'Infectious Disease',
      enrollment_goal: 500,
    },
    {
      id: 'TRIAL-004',
      name: 'Alzheimer\'s Prevention Study',
      phase: 'Phase III',
      status: 'active',
      participants: 128,
      startDate: 'Mar 01, 2024',
      principal_investigator: 'Dr. James Wilson',
      disease_area: 'Neurology',
      enrollment_goal: 300,
    },
    {
      id: 'TRIAL-005',
      name: 'Cancer Immunotherapy Trial',
      phase: 'Phase II',
      status: 'pending',
      participants: 0,
      startDate: 'May 01, 2024',
      principal_investigator: 'Dr. Lisa Anderson',
      disease_area: 'Oncology',
      enrollment_goal: 200,
    },
  ];

  @ViewChild('paginator') paginator: any;
  @ViewChild('sort') sort: any;

  ngOnInit(): void {
    this.loadTrials();
  }

  loadTrials(): void {
    this.isLoading = true;
    // Simulate API call
    setTimeout(() => {
      this.dataSource.data = this.allTrials;
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      this.isLoading = false;
    }, 500);
  }

  applyFilters(): void {
    this.dataSource.data = this.allTrials.filter(trial => {
      const matchesSearch =
        trial.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        trial.disease_area.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus = !this.selectedStatus || trial.status === this.selectedStatus;
      const matchesPhase = !this.selectedPhase || trial.phase === this.selectedPhase;

      return matchesSearch && matchesStatus && matchesPhase;
    });
  }
}
