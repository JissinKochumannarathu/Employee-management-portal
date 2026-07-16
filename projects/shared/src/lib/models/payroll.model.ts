export interface SalaryDetail {
  id: number;
  employeeId: number;
  employeeName: string;
  department: string;
  basicSalary: number;
  hra: number;
  conveyance: number;
  medical: number;
  specialAllowance: number;
  pf: number;
  tax: number;
  grossSalary: number;
  netSalary: number;
  month: string;
  year: number;
}

export interface Payslip {
  id: number;
  employeeId: number;
  employeeName: string;
  department: string;
  designation: string;
  month: string;
  year: number;
  pan: string;
  bankAccount: string;
  daysWorked: number;
  earnings: {
    basic: number;
    hra: number;
    conveyance: number;
    medical: number;
    specialAllowance: number;
  };
  deductions: {
    pf: number;
    professionalTax: number;
    tds: number;
    other: number;
  };
  grossEarnings: number;
  grossDeductions: number;
  netPay: number;
}
