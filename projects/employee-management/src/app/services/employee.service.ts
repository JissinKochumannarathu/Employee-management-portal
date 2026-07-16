import { Injectable, signal, computed } from '@angular/core';
import { Employee, Department, DEPARTMENTS } from '../../../../shared/src/lib/models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees = signal<Employee[]>(this.generateMockData());

  allEmployees = this.employees.asReadonly();

  totalCount = computed(() => this.employees().length);

  departmentCounts = computed(() => {
    const counts: Record<string, number> = {};
    this.employees().forEach((e) => {
      counts[e.department] = (counts[e.department] || 0) + 1;
    });
    return counts;
  });

  getEmployeeById(id: number): Employee | undefined {
    return this.employees().find((e) => e.id === id);
  }

  searchEmployees(query: string): Employee[] {
    const q = query.toLowerCase();
    return this.employees().filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q)
    );
  }

  filterByDepartment(department: Department | 'All'): Employee[] {
    if (department === 'All') return this.employees();
    return this.employees().filter((e) => e.department === department);
  }

  addEmployee(employee: Omit<Employee, 'id'>): Employee {
    const newEmployee: Employee = {
      ...employee,
      id: this.generateId(),
    };
    this.employees.update((list) => [...list, newEmployee]);
    return newEmployee;
  }

  updateEmployee(id: number, data: Omit<Employee, 'id'>): void {
    this.employees.update((list) =>
      list.map((e) => (e.id === id ? { ...data, id } : e))
    );
  }

  deleteEmployee(id: number): void {
    this.employees.update((list) => list.filter((e) => e.id !== id));
  }

  private generateId(): number {
    const ids = this.employees().map((e) => e.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  }

  private generateMockData(): Employee[] {
    return [
      { id: 1, name: 'Emily Rodriguez', department: 'Engineering', role: 'Senior Developer', email: 'emily.r@company.com', joiningDate: '2025-03-15', phone: '+1-555-0101', salary: 95000 },
      { id: 2, name: 'James Wilson', department: 'Marketing', role: 'Marketing Lead', email: 'james.w@company.com', joiningDate: '2024-08-22', phone: '+1-555-0102', salary: 82000 },
      { id: 3, name: 'Ava Thompson', department: 'Finance', role: 'Senior Accountant', email: 'ava.t@company.com', joiningDate: '2023-11-10', phone: '+1-555-0103', salary: 78000 },
      { id: 4, name: 'Liam Martinez', department: 'HR', role: 'HR Manager', email: 'liam.m@company.com', joiningDate: '2024-06-05', phone: '+1-555-0104', salary: 75000 },
      { id: 5, name: 'Sophia Lee', department: 'Sales', role: 'Sales Executive', email: 'sophia.l@company.com', joiningDate: '2025-01-20', phone: '+1-555-0105', salary: 70000 },
      { id: 6, name: 'Noah Garcia', department: 'Engineering', role: 'Backend Developer', email: 'noah.g@company.com', joiningDate: '2025-07-01', phone: '+1-555-0106', salary: 88000 },
      { id: 7, name: 'Isabella Brown', department: 'Operations', role: 'Operations Lead', email: 'isabella.b@company.com', joiningDate: '2024-04-18', phone: '+1-555-0107', salary: 80000 },
      { id: 8, name: 'Ethan Davis', department: 'Engineering', role: 'Frontend Developer', email: 'ethan.d@company.com', joiningDate: '2025-02-14', phone: '+1-555-0108', salary: 85000 },
      { id: 9, name: 'Mia Johnson', department: 'Marketing', role: 'Content Strategist', email: 'mia.j@company.com', joiningDate: '2024-09-30', phone: '+1-555-0109', salary: 68000 },
      { id: 10, name: 'Lucas Miller', department: 'Finance', role: 'Financial Analyst', email: 'lucas.m@company.com', joiningDate: '2025-05-08', phone: '+1-555-0110', salary: 72000 },
      { id: 11, name: 'Charlotte Taylor', department: 'HR', role: 'Recruiter', email: 'charlotte.t@company.com', joiningDate: '2024-12-01', phone: '+1-555-0111', salary: 65000 },
      { id: 12, name: 'Benjamin Anderson', department: 'Sales', role: 'Account Manager', email: 'ben.a@company.com', joiningDate: '2023-07-25', phone: '+1-555-0112', salary: 73000 },
    ];
  }
}
