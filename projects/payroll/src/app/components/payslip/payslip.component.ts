import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PayrollService } from '../../services/payroll.service';
import { Payslip } from '../../../../../shared/src/lib/models/payroll.model';

@Component({
  selector: 'app-payslip',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container" *ngIf="payslip(); else notFound">
      <a routerLink=".." class="back-link no-print">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Payroll
      </a>

      <div class="payslip-card">
        <div class="payslip-header">
          <div class="company-info">
            <h2>TechCorp Inc.</h2>
            <p>123 Business Avenue, San Francisco, CA 94107</p>
            <p>contact&#64;techcorp.com | +1 (555) 123-4567</p>
          </div>
          <div class="payslip-title">
            <h3>PAYSLIP</h3>
            <p>{{ payslip()!.month }} {{ payslip()!.year }}</p>
          </div>
        </div>

        <div class="employee-section">
          <div class="info-row">
            <div class="info-group">
              <span class="label">Employee Name</span>
              <span class="value">{{ payslip()!.employeeName }}</span>
            </div>
            <div class="info-group">
              <span class="label">Employee ID</span>
              <span class="value">EMP-{{ payslip()!.employeeId }}</span>
            </div>
            <div class="info-group">
              <span class="label">Department</span>
              <span class="value">{{ payslip()!.department }}</span>
            </div>
            <div class="info-group">
              <span class="label">Designation</span>
              <span class="value">{{ payslip()!.designation }}</span>
            </div>
          </div>
          <div class="info-row">
            <div class="info-group">
              <span class="label">PAN</span>
              <span class="value">{{ payslip()!.pan }}</span>
            </div>
            <div class="info-group">
              <span class="label">Bank Account</span>
              <span class="value">{{ payslip()!.bankAccount }}</span>
            </div>
            <div class="info-group">
              <span class="label">Days Worked</span>
              <span class="value">{{ payslip()!.daysWorked }} days</span>
            </div>
            <div class="info-group"></div>
          </div>
        </div>

        <div class="pay-details">
          <div class="earnings-section">
            <h4>Earnings</h4>
            <table>
              <tbody>
                <tr><td>Basic Salary</td><td class="amount">{{ payslip()!.earnings.basic | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>House Rent Allowance</td><td class="amount">{{ payslip()!.earnings.hra | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Conveyance Allowance</td><td class="amount">{{ payslip()!.earnings.conveyance | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Medical Allowance</td><td class="amount">{{ payslip()!.earnings.medical | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Special Allowance</td><td class="amount">{{ payslip()!.earnings.specialAllowance | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr class="total-row"><td><strong>Gross Earnings</strong></td><td class="amount"><strong>{{ payslip()!.grossEarnings | currency:'USD':'symbol':'1.0-0' }}</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="deductions-section">
            <h4>Deductions</h4>
            <table>
              <tbody>
                <tr><td>Provident Fund</td><td class="amount deduction">{{ payslip()!.deductions.pf | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Professional Tax</td><td class="amount deduction">{{ payslip()!.deductions.professionalTax | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Income Tax (TDS)</td><td class="amount deduction">{{ payslip()!.deductions.tds | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr><td>Other Deductions</td><td class="amount deduction">{{ payslip()!.deductions.other | currency:'USD':'symbol':'1.0-0' }}</td></tr>
                <tr class="total-row"><td><strong>Gross Deductions</strong></td><td class="amount deduction"><strong>{{ payslip()!.grossDeductions | currency:'USD':'symbol':'1.0-0' }}</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="net-pay-section">
          <div class="net-pay-box">
            <span class="net-label">Net Pay</span>
            <span class="net-amount">{{ payslip()!.netPay | currency:'USD':'symbol':'1.0-0' }}</span>
            <span class="net-words">({{ numberToWords(payslip()!.netPay) }} only)</span>
          </div>
        </div>

        <div class="payslip-footer">
          <p>This is a computer-generated payslip and does not require a signature.</p>
          <p>Generated on: {{ today }}</p>
        </div>
      </div>

      <button class="btn-print no-print" (click)="printPayslip()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 12H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-2"/><rect x="6" y="14" width="12" height="8"/>
        </svg>
        Print Payslip
      </button>
    </div>

    <ng-template #notFound>
      <div class="not-found">
        <h2>Payslip Not Found</h2>
        <a routerLink=".." class="btn-primary">Back to Payroll</a>
      </div>
    </ng-template>
  `,
  styles: [`
    .page-container { max-width: 850px; }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px; color: #64748b;
      text-decoration: none; font-size: 14px; margin-bottom: 16px; transition: color 0.2s;
    }
    .back-link:hover { color: #2563eb; }

    .payslip-card {
      background: #fff; border-radius: 12px; border: 1px solid #e2e8f0;
      overflow: hidden; margin-bottom: 20px;
    }
    .payslip-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      padding: 30px; background: #f8fafc; border-bottom: 2px solid #2563eb;
    }
    .company-info h2 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; }
    .company-info p { font-size: 12px; color: #64748b; margin: 2px 0; }
    .payslip-title { text-align: right; }
    .payslip-title h3 { font-size: 20px; font-weight: 700; color: #2563eb; margin: 0 0 4px 0; letter-spacing: 2px; }
    .payslip-title p { font-size: 14px; color: #64748b; margin: 0; }

    .employee-section { padding: 20px 30px; border-bottom: 1px solid #e2e8f0; }
    .info-row { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 16px; margin-bottom: 14px; }
    .info-row:last-child { margin-bottom: 0; }
    .info-group { display: flex; flex-direction: column; gap: 4px; }
    .label { font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; }
    .value { font-size: 14px; color: #1e293b; font-weight: 500; }

    .pay-details { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
    .earnings-section, .deductions-section { padding: 20px 30px; }
    .earnings-section { border-right: 1px solid #e2e8f0; }
    .earnings-section h4, .deductions-section h4 {
      font-size: 15px; font-weight: 600; color: #1e293b; margin: 0 0 14px 0; padding-bottom: 10px;
      border-bottom: 1px solid #f1f5f9;
    }
    .earnings-section h4 { color: #16a34a; }
    .deductions-section h4 { color: #dc2626; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 8px 0; font-size: 13px; color: #334155; }
    .amount { text-align: right; font-weight: 500; }
    .deduction { color: #dc2626; }
    .total-row td { padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 14px; }

    .net-pay-section {
      padding: 20px 30px; background: linear-gradient(135deg, #2563eb, #7c3aed);
      margin: 0 30px 30px; border-radius: 10px; text-align: center;
    }
    .net-pay-box { display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .net-label { font-size: 13px; color: rgba(255,255,255,0.8); text-transform: uppercase; letter-spacing: 1px; }
    .net-amount { font-size: 36px; font-weight: 800; color: #fff; }
    .net-words { font-size: 12px; color: rgba(255,255,255,0.7); text-transform: uppercase; }

    .payslip-footer { padding: 16px 30px; text-align: center; border-top: 1px solid #e2e8f0; }
    .payslip-footer p { font-size: 12px; color: #94a3b8; margin: 2px 0; }

    .btn-print {
      display: flex; align-items: center; gap: 8px; padding: 12px 24px; margin: 0 auto;
      background: #2563eb; color: #fff; border: none; border-radius: 8px;
      font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s;
    }
    .btn-print:hover { background: #1d4ed8; }

    .not-found { text-align: center; padding: 60px 20px; }
    .not-found h2 { font-size: 22px; color: #1e293b; margin: 0 0 20px 0; }
    .btn-primary {
      display: inline-flex; align-items: center; padding: 10px 24px;
      background: #2563eb; color: #fff; border: none; border-radius: 8px;
      font-size: 14px; font-weight: 600; text-decoration: none;
    }

    @media print {
      .no-print { display: none !important; }
      body { background: #fff; }
      .payslip-card { border: 1px solid #000; box-shadow: none; }
    }
    @media (max-width: 768px) {
      .pay-details { grid-template-columns: 1fr; }
      .earnings-section { border-right: none; border-bottom: 1px solid #e2e8f0; }
    }
  `],
})
export class PayslipComponent {
  private payrollService = inject(PayrollService);
  private route = inject(ActivatedRoute);

  payslip = signal<Payslip | undefined>(undefined);
  today = new Date().toLocaleDateString();

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.payslip.set(this.payrollService.getPayslipById(+id));
    }
  }

  printPayslip(): void {
    window.print();
  }

  numberToWords(n: number): string {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const convert = (num: number): string => {
      if (num < 10) return ones[num];
      if (num < 20) return teens[num - 10];
      if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
      if (num < 1000) return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 ? ' and ' + convert(num % 100) : '');
      if (num < 100000) return convert(Math.floor(num / 1000)) + ' Thousand' + (num % 1000 ? ' ' + convert(num % 1000) : '');
      return convert(Math.floor(num / 100000)) + ' Lakh' + (num % 100000 ? ' ' + convert(num % 100000) : '');
    };
    return n === 0 ? 'Zero' : convert(n);
  }
}
