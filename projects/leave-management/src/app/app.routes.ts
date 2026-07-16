import { Routes } from '@angular/router';
import { LeaveDashboardComponent } from './components/leave-dashboard/leave-dashboard.component';
import { ApplyLeaveComponent } from './components/apply-leave/apply-leave.component';
import { LeaveRequestsComponent } from './components/leave-requests/leave-requests.component';

export const routes: Routes = [
  { path: '', component: LeaveDashboardComponent },
  { path: 'apply', component: ApplyLeaveComponent },
  { path: 'requests', component: LeaveRequestsComponent },
];
