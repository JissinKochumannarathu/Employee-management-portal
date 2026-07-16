import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PayrollService } from '../../services/payroll.service';

@Component({
  selector: 'app-salary-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <a routerLink=".." class="back-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Payroll
      </a>

      <h1>Salary Details</h1>
      <p class="subtitle">July 2026 - Complete salary breakdown</p>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Basic</th>
              <th>HRA</th>
              <th>Allowances</th>
              <th>Gross</th>
              <th>PF</th>
              <th>Tax</th>
              <th class="net-header">Net Pay</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let s of payrollService.allSalaries()">
              <td class="emp-name">{{ s.employeeName }}</td>
              <td><span class="badge">{{ s.department }}</span></td>
              <td>{{ s.basicSalary | currency:'USD':'symbol':'1.0-0' }}</td>
              <td>{{ s.hra | currency:'USD':'symbol':'1.0-0' }}</td>
              <td>{{ (s.conveyance + s.medical + s.specialAllowance) | currency:'USD':'symbol':'1.0-0' }}</td>
              <td>{{ s.grossSalary | currency:'USD':'symbol':'1.0-0' }}</td>
              <td class="deduction">{{ s.pf | currency:'USD':'symbol':'1.0-0' }}</td>
              <td class="deduction">{{ s.tax | currency:'USD':'symbol':'1.0-0' }}</td>
              <td class="net-pay">{{ s.netSalary | currency:'USD':'symbol':'1.0-0' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 1300px; }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px; color: #64748b;
      text-decoration: none; font-size: 14px; margin-bottom: 16px; transition: color 0.2s;
    }
    .back-link:hover { color: #2563eb; }
    h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; }
    .subtitle { color: #64748b; font-size: 14px; margin: 0 0 24px 0; }

    .table-card { background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; min-width: 1100px; }
    th {
      text-align: left; padding: 14px 14px; font-size: 12px; font-weight: 600; color: #64748b;
      text-transform: uppercase; letter-spacing: 0.5px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
    }
    .net-header { color: #16a34a; }
    td { padding: 12px 14px; font-size: 14px; color: #334155; border-bottom: 1px solid #f1f5f9; }
    .emp-name { font-weight: 600; color: #1e293b; }
    .badge { background: #eff6ff; color: #2563eb; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .deduction { color: #dc2626; font-weight: 500; }
    .net-pay { color: #16a34a; font-weight: 700; font-size: 15px; }
  `],
})
export class SalaryDetailsComponent {
  payrollService = inject(PayrollService);
}
