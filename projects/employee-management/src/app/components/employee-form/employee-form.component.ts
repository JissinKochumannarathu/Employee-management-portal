import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { DEPARTMENTS } from '../../../../../shared/src/lib/models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container">
      <a routerLink=".." class="back-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Employees
      </a>

      <h1>{{ isEditMode() ? 'Edit Employee' : 'Add New Employee' }}</h1>

      <form (ngSubmit)="onSubmit()" #empForm="ngForm" class="employee-form">
        <div class="form-card">
          <h3>Personal Information</h3>
          <div class="form-grid">
            <div class="form-group full-width">
              <label for="name">Full Name *</label>
              <input type="text" id="name" name="name" [(ngModel)]="form.name" required placeholder="Enter full name" />
            </div>
            <div class="form-group">
              <label for="email">Email *</label>
              <input type="email" id="email" name="email" [(ngModel)]="form.email" required placeholder="email@company.com" />
            </div>
            <div class="form-group">
              <label for="phone">Phone</label>
              <input type="text" id="phone" name="phone" [(ngModel)]="form.phone" placeholder="+1-555-XXXX" />
            </div>
          </div>
        </div>

        <div class="form-card">
          <h3>Employment Details</h3>
          <div class="form-grid">
            <div class="form-group">
              <label for="department">Department *</label>
              <select id="department" name="department" [(ngModel)]="form.department" required>
                <option value="">Select Department</option>
                <option *ngFor="let dept of departments" [value]="dept">{{ dept }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="role">Role *</label>
              <input type="text" id="role" name="role" [(ngModel)]="form.role" required placeholder="e.g. Senior Developer" />
            </div>
            <div class="form-group">
              <label for="joiningDate">Joining Date *</label>
              <input type="date" id="joiningDate" name="joiningDate" [(ngModel)]="form.joiningDate" required />
            </div>
            <div class="form-group">
              <label for="salary">Annual Salary</label>
              <input type="number" id="salary" name="salary" [(ngModel)]="form.salary" placeholder="Enter salary" />
            </div>
          </div>
        </div>

        <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>

        <div class="form-actions">
          <a routerLink=".." class="btn-secondary">Cancel</a>
          <button type="submit" class="btn-primary" [disabled]="!empForm.form.valid">
            {{ isEditMode() ? 'Update Employee' : 'Add Employee' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 800px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #64748b;
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 16px;
      transition: color 0.2s;
    }

    .back-link:hover {
      color: #2563eb;
    }

    h1 {
      font-size: 24px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 24px 0;
    }

    .form-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #e2e8f0;
      margin-bottom: 20px;
    }

    .form-card h3 {
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 20px 0;
      padding-bottom: 14px;
      border-bottom: 1px solid #f1f5f9;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-size: 13px;
      font-weight: 600;
      color: #334155;
      margin-bottom: 6px;
    }

    .form-group input,
    .form-group select {
      padding: 10px 14px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-size: 14px;
      color: #1e293b;
      background: #f8fafc;
      outline: none;
      transition: border-color 0.2s;
    }

    .form-group input:focus,
    .form-group select:focus {
      border-color: #2563eb;
      background: #fff;
    }

    .error-message {
      background: #fef2f2;
      color: #dc2626;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 16px;
      border: 1px solid #fecaca;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
    }

    .btn-primary {
      padding: 11px 28px;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }

    .btn-primary:hover:not(:disabled) {
      background: #1d4ed8;
    }

    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-secondary {
      padding: 11px 28px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: #fff;
      color: #334155;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
    }

    .btn-secondary:hover {
      background: #f8fafc;
    }
  `],
})
export class EmployeeFormComponent {
  private employeeService = inject(EmployeeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  departments = DEPARTMENTS;
  errorMessage = '';
  editId: number | null = null;

  form = {
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    joiningDate: '',
    salary: undefined as number | undefined,
  };

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      const emp = this.employeeService.getEmployeeById(this.editId);
      if (emp) {
        this.form = {
          name: emp.name,
          email: emp.email,
          phone: emp.phone ?? '',
          department: emp.department,
          role: emp.role,
          joiningDate: emp.joiningDate,
          salary: emp.salary,
        };
      }
    }
  }

  isEditMode(): boolean {
    return this.editId !== null;
  }

  onSubmit(): void {
    this.errorMessage = '';
    try {
      if (this.editId !== null) {
        this.employeeService.updateEmployee(this.editId, {
          name: this.form.name,
          email: this.form.email,
          phone: this.form.phone,
          department: this.form.department,
          role: this.form.role,
          joiningDate: this.form.joiningDate,
          salary: this.form.salary,
        });
      } else {
        this.employeeService.addEmployee({
          name: this.form.name,
          email: this.form.email,
          phone: this.form.phone,
          department: this.form.department,
          role: this.form.role,
          joiningDate: this.form.joiningDate,
          salary: this.form.salary,
        });
      }
      this.router.navigate(['..'], { relativeTo: this.route });
    } catch {
      this.errorMessage = 'Failed to save employee. Please try again.';
    }
  }
}
