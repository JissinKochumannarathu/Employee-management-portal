import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PayrollService } from '../../services/payroll.service';

@Component({
  selector: 'app-payroll-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Payroll Dashboard</h1>
          <p>July 2026 - Payroll Summary</p>
        </div>
        <a routerLink="salaries" class="btn-primary">View Salary Details</a>
      </div>

      <div class="stats-grid">
        <div class="stat-card highlight">
          <span class="stat-label">Total Payroll</span>
          <span class="stat-count">{{ payrollService.totalPayroll() | currency:'USD':'symbol':'1.0-0' }}</span>
          <span class="stat-sub">This month</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Average Salary</span>
          <span class="stat-count">{{ payrollService.avgSalary() | currency:'USD':'symbol':'1.0-0' }}</span>
          <span class="stat-sub">Per employee</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Employees</span>
          <span class="stat-count">{{ payrollService.allSalaries().length }}</span>
          <span class="stat-sub">On payroll</span>
        </div>
      </div>

      <div class="section">
        <h3>Department-wise Payroll</h3>
        <div class="dept-grid">
          <div class="dept-card" *ngFor="let item of deptPayrolls()">
            <div class="dept-bar">
              <div class="dept-fill" [style.width.%]="item.percentage" [style.background]="item.color"></div>
            </div>
            <div class="dept-info">
              <span class="dept-name">{{ item.department }}</span>
              <span class="dept-amount">{{ item.amount | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h3>Recent Payslips</h3>
          <a routerLink="salaries" class="view-all">View All</a>
        </div>
        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Gross Salary</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let slip of recentPayslips()">
                <td class="emp-name">{{ slip.employeeName }}</td>
                <td><span class="badge">{{ slip.department }}</span></td>
                <td>{{ slip.grossEarnings | currency:'USD':'symbol':'1.0-0' }}</td>
                <td class="deduction">{{ slip.grossDeductions | currency:'USD':'symbol':'1.0-0' }}</td>
                <td class="net-pay">{{ slip.netPay | currency:'USD':'symbol':'1.0-0' }}</td>
                <td>
                  <a [routerLink]="['payslip', slip.id]" class="btn-view">View Payslip</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 1100px; }
    .page-header {
      display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px;
    }
    .page-header h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; }
    .page-header p { color: #64748b; font-size: 14px; margin: 0; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px;
      background: #2563eb; color: #fff; border: none; border-radius: 8px;
      font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; transition: background 0.2s;
    }
    .btn-primary:hover { background: #1d4ed8; }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 28px; }
    .stat-card {
      background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;
      display: flex; flex-direction: column; gap: 6px;
    }
    .stat-card.highlight { background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff; border: none; }
    .stat-label { font-size: 13px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .highlight .stat-label { color: rgba(255,255,255,0.8); }
    .stat-count { font-size: 30px; font-weight: 700; color: #1e293b; }
    .highlight .stat-count { color: #fff; }
    .stat-sub { font-size: 12px; color: #94a3b8; }
    .highlight .stat-sub { color: rgba(255,255,255,0.7); }

    .section { margin-bottom: 28px; }
    .section h3 { font-size: 17px; font-weight: 600; color: #1e293b; margin: 0 0 16px 0; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .section-header h3 { margin: 0; }
    .view-all { font-size: 13px; color: #2563eb; text-decoration: none; font-weight: 500; }

    .dept-grid { display: flex; flex-direction: column; gap: 12px; }
    .dept-card {
      background: #fff; border-radius: 10px; padding: 16px 20px; border: 1px solid #e2e8f0;
    }
    .dept-bar { height: 8px; background: #f1f5f9; border-radius: 4px; margin-bottom: 10px; overflow: hidden; }
    .dept-fill { height: 100%; border-radius: 4px; transition: width 0.6s ease; }
    .dept-info { display: flex; justify-content: space-between; }
    .dept-name { font-size: 14px; font-weight: 600; color: #1e293b; }
    .dept-amount { font-size: 14px; font-weight: 600; color: #2563eb; }

    .table-card { background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    th {
      text-align: left; padding: 14px 16px; font-size: 12px; font-weight: 600; color: #64748b;
      text-transform: uppercase; letter-spacing: 0.5px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
    }
    td { padding: 14px 16px; font-size: 14px; color: #334155; border-bottom: 1px solid #f1f5f9; }
    .emp-name { font-weight: 600; color: #1e293b; }
    .badge { background: #eff6ff; color: #2563eb; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .deduction { color: #dc2626; font-weight: 500; }
    .net-pay { color: #16a34a; font-weight: 700; }
    .btn-view {
      padding: 5px 14px; background: #f1f5f9; color: #2563eb; border-radius: 6px;
      font-size: 12px; font-weight: 600; text-decoration: none; transition: background 0.2s;
    }
    .btn-view:hover { background: #e0e7ff; }
  `],
})
export class PayrollDashboardComponent {
  payrollService = inject(PayrollService);

  recentPayslips() {
    return this.payrollService.allPayslips().slice(0, 6);
  }

  deptPayrolls() {
    const total = this.payrollService.totalPayroll();
    const depts = this.payrollService.departmentPayroll();
    const colors = ['#2563eb', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4'];
    return Object.entries(depts).map(([dept, amount], i) => ({
      department: dept,
      amount,
      percentage: total ? (amount / total) * 100 : 0,
      color: colors[i % colors.length],
    }));
  }
}
