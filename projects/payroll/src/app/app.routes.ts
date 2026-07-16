import { Routes } from '@angular/router';
import { PayrollDashboardComponent } from './components/payroll-dashboard/payroll-dashboard.component';
import { SalaryDetailsComponent } from './components/salary-details/salary-details.component';
import { PayslipComponent } from './components/payslip/payslip.component';

export const routes: Routes = [
  { path: '', component: PayrollDashboardComponent },
  { path: 'salaries', component: SalaryDetailsComponent },
  { path: 'payslip/:id', component: PayslipComponent },
];
