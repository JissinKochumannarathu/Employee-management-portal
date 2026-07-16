import { Routes } from '@angular/router';
import { authGuard } from '@shared/guards';
import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeeListComponent } from '../../../employee-management/src/app/components/employee-list/employee-list.component';
import { EmployeeFormComponent } from '../../../employee-management/src/app/components/employee-form/employee-form.component';
import { EmployeeDetailsComponent } from '../../../employee-management/src/app/components/employee-details/employee-details.component';
import { LeaveDashboardComponent } from '../../../leave-management/src/app/components/leave-dashboard/leave-dashboard.component';
import { ApplyLeaveComponent } from '../../../leave-management/src/app/components/apply-leave/apply-leave.component';
import { LeaveRequestsComponent } from '../../../leave-management/src/app/components/leave-requests/leave-requests.component';
import { PayrollDashboardComponent } from '../../../payroll/src/app/components/payroll-dashboard/payroll-dashboard.component';
import { SalaryDetailsComponent } from '../../../payroll/src/app/components/salary-details/salary-details.component';
import { PayslipComponent } from '../../../payroll/src/app/components/payslip/payslip.component';
import { ReportsDashboardComponent } from '../../../reports/src/app/components/reports-dashboard/reports-dashboard.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'employees', component: EmployeeListComponent },
      { path: 'employees/add', component: EmployeeFormComponent },
      { path: 'employees/edit/:id', component: EmployeeFormComponent },
      { path: 'employees/:id', component: EmployeeDetailsComponent },
      { path: 'leaves', component: LeaveDashboardComponent },
      { path: 'leaves/apply', component: ApplyLeaveComponent },
      { path: 'leaves/requests', component: LeaveRequestsComponent },
      { path: 'payroll', component: PayrollDashboardComponent },
      { path: 'payroll/salaries', component: SalaryDetailsComponent },
      { path: 'payroll/payslip/:id', component: PayslipComponent },
      { path: 'reports', component: ReportsDashboardComponent },
    ],
  },
  { path: '**', redirectTo: '/dashboard' },
];
