import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { TrialsListComponent } from './pages/trials/trials-list.component';
import { TrialFormComponent } from './pages/trials/trial-form.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { title: 'Dashboard' }
  },
  {
    path: 'trials',
    children: [
      {
        path: '',
        component: TrialsListComponent,
        data: { title: 'Trials' }
      },
      {
        path: 'new',
        component: TrialFormComponent,
        data: { title: 'Create Trial' }
      },
      {
        path: ':id/edit',
        component: TrialFormComponent,
        data: { title: 'Edit Trial' }
      }
    ]
  },
  {
    path: 'participants',
    loadComponent: () => import('./pages/participants/participants-list.component').then(m => m.ParticipantsListComponent),
    data: { title: 'Participants' }
  },
  {
    path: 'reports',
    loadComponent: () => import('./pages/reports/reports.component').then(m => m.ReportsComponent),
    data: { title: 'Reports' }
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
