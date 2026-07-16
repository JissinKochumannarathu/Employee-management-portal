export interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
  email: string;
  joiningDate: string;
  phone?: string;
  salary?: number;
}

export type Department = 'Engineering' | 'HR' | 'Finance' | 'Marketing' | 'Sales' | 'Operations';

export const DEPARTMENTS: Department[] = [
  'Engineering', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'
];
