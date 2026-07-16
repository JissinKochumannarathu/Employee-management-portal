import { Injectable, signal, computed } from '@angular/core';
import { SalaryDetail, Payslip } from '../../../../shared/src/lib/models/payroll.model';

@Injectable({ providedIn: 'root' })
export class PayrollService {
  private salaries = signal<SalaryDetail[]>(this.generateSalaryData());
  private payslips = signal<Payslip[]>(this.generatePayslips());

  allSalaries = this.salaries.asReadonly();
  allPayslips = this.payslips.asReadonly();

  totalPayroll = computed(() =>
    this.salaries().reduce((sum, s) => sum + s.netSalary, 0)
  );

  avgSalary = computed(() =>
    this.salaries().length ? Math.round(this.totalPayroll() / this.salaries().length) : 0
  );

  departmentPayroll = computed(() => {
    const depts: Record<string, number> = {};
    this.salaries().forEach((s) => {
      depts[s.department] = (depts[s.department] || 0) + s.netSalary;
    });
    return depts;
  });

  getPayslipById(id: number): Payslip | undefined {
    return this.payslips().find((p) => p.id === id);
  }

  getPayslipsByEmployee(employeeId: number): Payslip[] {
    return this.payslips().filter((p) => p.employeeId === employeeId);
  }

  private generateSalaryData(): SalaryDetail[] {
    return [
      { id: 1, employeeId: 1, employeeName: 'Emily Rodriguez', department: 'Engineering', basicSalary: 50000, hra: 20000, conveyance: 3000, medical: 2000, specialAllowance: 20000, pf: 6000, tax: 8000, grossSalary: 95000, netSalary: 81000, month: 'July', year: 2026 },
      { id: 2, employeeId: 2, employeeName: 'James Wilson', department: 'Marketing', basicSalary: 45000, hra: 18000, conveyance: 2500, medical: 1500, specialAllowance: 15000, pf: 5400, tax: 6500, grossSalary: 82000, netSalary: 70100, month: 'July', year: 2026 },
      { id: 3, employeeId: 3, employeeName: 'Ava Thompson', department: 'Finance', basicSalary: 42000, hra: 16000, conveyance: 2500, medical: 1500, specialAllowance: 16000, pf: 5040, tax: 6000, grossSalary: 78000, netSalary: 66960, month: 'July', year: 2026 },
      { id: 4, employeeId: 4, employeeName: 'Liam Martinez', department: 'HR', basicSalary: 40000, hra: 15000, conveyance: 2500, medical: 1500, specialAllowance: 16000, pf: 4800, tax: 5500, grossSalary: 75000, netSalary: 64700, month: 'July', year: 2026 },
      { id: 5, employeeId: 5, employeeName: 'Sophia Lee', department: 'Sales', basicSalary: 38000, hra: 14000, conveyance: 2000, medical: 1000, specialAllowance: 15000, pf: 4560, tax: 5000, grossSalary: 70000, netSalary: 60440, month: 'July', year: 2026 },
      { id: 6, employeeId: 6, employeeName: 'Noah Garcia', department: 'Engineering', basicSalary: 48000, hra: 19000, conveyance: 3000, medical: 2000, specialAllowance: 16000, pf: 5760, tax: 7500, grossSalary: 88000, netSalary: 74740, month: 'July', year: 2026 },
    ];
  }

  private generatePayslips(): Payslip[] {
    return this.salaries().map((s) => ({
      id: s.id + 100,
      employeeId: s.employeeId,
      employeeName: s.employeeName,
      department: s.department,
      designation: s.department === 'Engineering' ? 'Developer' : s.department + ' Professional',
      month: s.month,
      year: s.year,
      pan: `ABCDE${s.employeeId}234F`,
      bankAccount: `XXXX${s.employeeId}5678`,
      daysWorked: 22,
      earnings: {
        basic: s.basicSalary,
        hra: s.hra,
        conveyance: s.conveyance,
        medical: s.medical,
        specialAllowance: s.specialAllowance,
      },
      deductions: {
        pf: s.pf,
        professionalTax: 200,
        tds: s.tax - 200,
        other: 0,
      },
      grossEarnings: s.grossSalary,
      grossDeductions: s.pf + s.tax,
      netPay: s.netSalary,
    }));
  }
}
