import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule,
  ],
  template: `
    <!-- Header -->
    <mat-toolbar color="primary" class="sticky top-0 z-10 shadow-md">
      <button mat-icon-button (click)="sidenav.toggle()" matTooltip="Toggle Menu">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="text-xl font-bold ml-4">Clinical Trial Manager</span>
      <span class="spacer"></span>
      <button mat-icon-button [matMenuTriggerFor]="userMenu" matTooltip="Account">
        <mat-icon>account_circle</mat-icon>
      </button>
      <mat-menu #userMenu="matMenu">
        <button mat-menu-item>
          <mat-icon>person</mat-icon>
          <span>Profile</span>
        </button>
        <button mat-menu-item>
          <mat-icon>settings</mat-icon>
          <span>Settings</span>
        </button>
        <mat-divider></mat-divider>
        <button mat-menu-item>
          <mat-icon>logout</mat-icon>
          <span>Logout</span>
        </button>
      </mat-menu>
    </mat-toolbar>

    <!-- Sidenav Container -->
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav class="sidenav" mode="side" [opened]="true" [autosize]="true">
        <div class="p-4 border-b">
          <h2 class="font-bold text-lg text-primary">Navigation</h2>
        </div>
        <mat-nav-list>
          <mat-list-item
            routerLink="/dashboard"
            routerLinkActive="active"
            (click)="closeSidenav()"
          >
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </mat-list-item>

          <mat-list-item
            routerLink="/trials"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ prefix: true }"
            (click)="closeSidenav()"
          >
            <mat-icon matListItemIcon>clinical_notes</mat-icon>
            <span matListItemTitle>Trials</span>
          </mat-list-item>

          <mat-list-item
            routerLink="/participants"
            routerLinkActive="active"
            (click)="closeSidenav()"
          >
            <mat-icon matListItemIcon>people</mat-icon>
            <span matListItemTitle>Participants</span>
          </mat-list-item>

          <mat-list-item
            routerLink="/reports"
            routerLinkActive="active"
            (click)="closeSidenav()"
          >
            <mat-icon matListItemIcon>assessment</mat-icon>
            <span matListItemTitle>Reports</span>
          </mat-list-item>
        </mat-nav-list>
      </mat-sidenav>

      <!-- Content -->
      <mat-sidenav-content>
        <div class="p-6 bg-gray-50 min-h-screen">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .sidenav-container {
      flex: 1;
      overflow: hidden;
    }

    .sidenav {
      width: 280px;
      border-right: 1px solid #e0e0e0;
    }

    mat-list-item.active {
      background-color: rgba(63, 81, 181, 0.12);
      color: #3f51b5;
    }

    mat-list-item.active mat-icon {
      color: #3f51b5;
    }

    mat-toolbar {
      background: linear-gradient(135deg, #3f51b5 0%, #283593 100%);
    }
  `]
})
export class AppComponent {
  title = 'Clinical Trial Manager';

  constructor() {}

  closeSidenav(): void {
    // For mobile, you could close the sidenav here
    // This example keeps it open on desktop
  }
}
