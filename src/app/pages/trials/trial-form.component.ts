import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-trial-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatChipsModule,
    MatExpansionModule,
    MatStepperModule,
    MatProgressBarModule,
  ],
  template: `
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">{{ isEditMode ? 'Edit Trial' : 'Create New Trial' }}</h1>
      <p class="text-gray-600 mt-2">Fill in the details below to {{ isEditMode ? 'update' : 'register' }} a clinical trial.</p>
    </div>

    <mat-stepper #stepper>
      <!-- Step 1: Basic Information -->
      <mat-step [stepControl]="basicInfoForm">
        <ng-template matStepLabel>Basic Information</ng-template>

        <mat-card class="mb-6">
          <mat-card-header>
            <mat-card-title>Trial Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="basicInfoForm" class="space-y-4">
              <mat-form-field class="w-full">
                <mat-label>Trial Name</mat-label>
                <input matInput formControlName="name" placeholder="e.g., Phase III Diabetes Study" required />
                <mat-error *ngIf="basicInfoForm.get('name')?.hasError('required')">
                  Trial name is required
                </mat-error>
              </mat-form-field>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <mat-form-field>
                  <mat-label>Phase</mat-label>
                  <mat-select formControlName="phase" required>
                    <mat-option value="Phase I">Phase I</mat-option>
                    <mat-option value="Phase II">Phase II</mat-option>
                    <mat-option value="Phase III">Phase III</mat-option>
                    <mat-option value="Phase IV">Phase IV</mat-option>
                  </mat-select>
                  <mat-error>Phase is required</mat-error>
                </mat-form-field>

                <mat-form-field>
                  <mat-label>Disease Area</mat-label>
                  <mat-select formControlName="disease_area" required>
                    <mat-option value="Diabetes">Diabetes</mat-option>
                    <mat-option value="Cardiovascular">Cardiovascular</mat-option>
                    <mat-option value="Oncology">Oncology</mat-option>
                    <mat-option value="Neurology">Neurology</mat-option>
                    <mat-option value="Infectious Disease">Infectious Disease</mat-option>
                  </mat-select>
                  <mat-error>Disease area is required</mat-error>
                </mat-form-field>
              </div>

              <mat-form-field class="w-full">
                <mat-label>Description</mat-label>
                <textarea matInput formControlName="description" placeholder="Brief description of the trial" rows="4"></textarea>
              </mat-form-field>

              <div class="flex justify-end gap-2 pt-4">
                <button mat-stroked-button matStepperPrevious>Back</button>
                <button mat-raised-button color="primary" matStepperNext [disabled]="!basicInfoForm.valid">
                  Next
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </mat-step>

      <!-- Step 2: Enrollment Details -->
      <mat-step [stepControl]="enrollmentForm">
        <ng-template matStepLabel>Enrollment</ng-template>

        <mat-card class="mb-6">
          <mat-card-header>
            <mat-card-title>Enrollment Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="enrollmentForm" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <mat-form-field>
                  <mat-label>Enrollment Goal</mat-label>
                  <input matInput type="number" formControlName="enrollment_goal" min="1" required />
                  <mat-error>Enrollment goal is required</mat-error>
                </mat-form-field>

                <mat-form-field>
                  <mat-label>Current Participants</mat-label>
                  <input matInput type="number" formControlName="participants" min="0" required />
                </mat-form-field>
              </div>

              <mat-form-field class="w-full">
                <mat-label>Inclusion Criteria</mat-label>
                <textarea matInput formControlName="inclusion_criteria" rows="4"></textarea>
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Exclusion Criteria</mat-label>
                <textarea matInput formControlName="exclusion_criteria" rows="4"></textarea>
              </mat-form-field>

              <div class="bg-blue-50 p-4 rounded-lg">
                <h4 class="font-semibold text-blue-900 mb-2">Progress</h4>
                <mat-progress-bar mode="determinate" [value]="getEnrollmentProgress()"></mat-progress-bar>
                <p class="text-sm text-blue-700 mt-2">
                  {{ enrollmentForm.get('participants')?.value || 0 }} / {{ enrollmentForm.get('enrollment_goal')?.value || 0 }}
                  participants ({{ getEnrollmentProgress() }}%)
                </p>
              </div>

              <div class="flex justify-end gap-2 pt-4">
                <button mat-stroked-button matStepperPrevious>Back</button>
                <button mat-raised-button color="primary" matStepperNext [disabled]="!enrollmentForm.valid">
                  Next
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </mat-step>

      <!-- Step 3: Team & Timeline -->
      <mat-step [stepControl]="teamForm">
        <ng-template matStepLabel>Team & Timeline</ng-template>

        <mat-card class="mb-6">
          <mat-card-header>
            <mat-card-title>Team & Timeline</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="teamForm" class="space-y-4">
              <mat-form-field class="w-full">
                <mat-label>Principal Investigator</mat-label>
                <input matInput formControlName="principal_investigator" placeholder="Name of the lead investigator" required />
                <mat-error>Principal investigator is required</mat-error>
              </mat-form-field>

              <mat-form-field class="w-full">
                <mat-label>Contact Email</mat-label>
                <input matInput type="email" formControlName="contact_email" required />
                <mat-error *ngIf="teamForm.get('contact_email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="teamForm.get('contact_email')?.hasError('email')">
                  Invalid email format
                </mat-error>
              </mat-form-field>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <mat-form-field>
                  <mat-label>Start Date</mat-label>
                  <input matInput [matDatepicker]="startPicker" formControlName="start_date" required />
                  <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
                  <mat-datepicker #startPicker></mat-datepicker>
                </mat-form-field>

                <mat-form-field>
                  <mat-label>Expected End Date</mat-label>
                  <input matInput [matDatepicker]="endPicker" formControlName="end_date" />
                  <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
                  <mat-datepicker #endPicker></mat-datepicker>
                </mat-form-field>
              </div>

              <div class="flex justify-end gap-2 pt-4">
                <button mat-stroked-button matStepperPrevious>Back</button>
                <button mat-raised-button color="primary" matStepperNext [disabled]="!teamForm.valid">
                  Next
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </mat-step>

      <!-- Step 4: Review & Submit -->
      <mat-step>
        <ng-template matStepLabel>Review</ng-template>

        <mat-card class="mb-6">
          <mat-card-header>
            <mat-card-title>Review Trial Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="space-y-6">
              <!-- Summary Section -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="p-4 bg-gray-50 rounded-lg">
                  <h4 class="font-semibold mb-3">Basic Information</h4>
                  <div class="space-y-2 text-sm">
                    <p><span class="font-medium">Name:</span> {{ basicInfoForm.get('name')?.value }}</p>
                    <p><span class="font-medium">Phase:</span> {{ basicInfoForm.get('phase')?.value }}</p>
                    <p><span class="font-medium">Disease Area:</span> {{ basicInfoForm.get('disease_area')?.value }}</p>
                  </div>
                </div>

                <div class="p-4 bg-gray-50 rounded-lg">
                  <h4 class="font-semibold mb-3">Enrollment</h4>
                  <div class="space-y-2 text-sm">
                    <p><span class="font-medium">Goal:</span> {{ enrollmentForm.get('enrollment_goal')?.value }}</p>
                    <p><span class="font-medium">Current:</span> {{ enrollmentForm.get('participants')?.value }}</p>
                    <p><span class="font-medium">Progress:</span> {{ getEnrollmentProgress() }}%</p>
                  </div>
                </div>

                <div class="p-4 bg-gray-50 rounded-lg">
                  <h4 class="font-semibold mb-3">Team</h4>
                  <div class="space-y-2 text-sm">
                    <p><span class="font-medium">PI:</span> {{ teamForm.get('principal_investigator')?.value }}</p>
                    <p><span class="font-medium">Email:</span> {{ teamForm.get('contact_email')?.value }}</p>
                  </div>
                </div>

                <div class="p-4 bg-gray-50 rounded-lg">
                  <h4 class="font-semibold mb-3">Timeline</h4>
                  <div class="space-y-2 text-sm">
                    <p><span class="font-medium">Start:</span> {{ teamForm.get('start_date')?.value | date }}</p>
                    <p><span class="font-medium">End:</span> {{ teamForm.get('end_date')?.value | date }}</p>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="flex justify-between pt-4 border-t">
                <button mat-stroked-button matStepperPrevious>Back</button>
                <div class="flex gap-2">
                  <button mat-stroked-button (click)="cancelSubmit()">Cancel</button>
                  <button mat-raised-button color="primary" (click)="submitForm()">
                    {{ isEditMode ? 'Update Trial' : 'Create Trial' }}
                  </button>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </mat-step>
    </mat-stepper>
  `,
  styles: [`
    :host ::ng-deep {
      mat-form-field {
        width: 100%;
      }

      .mat-horizontal-stepper-header {
        height: auto !important;
      }
    }
  `]
})
export class TrialFormComponent implements OnInit {
  isEditMode = false;

  basicInfoForm: FormGroup;
  enrollmentForm: FormGroup;
  teamForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.basicInfoForm = this.fb.group({
      name: ['', Validators.required],
      phase: ['', Validators.required],
      disease_area: ['', Validators.required],
      description: [''],
    });

    this.enrollmentForm = this.fb.group({
      enrollment_goal: [100, [Validators.required, Validators.min(1)]],
      participants: [0, [Validators.required, Validators.min(0)]],
      inclusion_criteria: [''],
      exclusion_criteria: [''],
    });

    this.teamForm = this.fb.group({
      principal_investigator: ['', Validators.required],
      contact_email: ['', [Validators.required, Validators.email]],
      start_date: ['', Validators.required],
      end_date: [''],
    });
  }

  ngOnInit(): void {
    // Load trial data if editing
  }

  getEnrollmentProgress(): number {
    const current = this.enrollmentForm.get('participants')?.value || 0;
    const goal = this.enrollmentForm.get('enrollment_goal')?.value || 1;
    return Math.min(100, Math.round((current / goal) * 100));
  }

  submitForm(): void {
    if (this.basicInfoForm.valid && this.enrollmentForm.valid && this.teamForm.valid) {
      const formData = {
        ...this.basicInfoForm.value,
        ...this.enrollmentForm.value,
        ...this.teamForm.value,
      };
      console.log('Submitting trial:', formData);
      // API call would go here
    }
  }

  cancelSubmit(): void {
    console.log('Form cancelled');
    // Navigate back
  }
}
