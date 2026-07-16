import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee, DEPARTMENTS, Department } from '../../../../../shared/src/lib/models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Employee Management</h1>
          <p>{{ totalCount() }} employees across {{ departmentCounts()['length'] }} departments</p>
        </div>
        <a routerLink="add" class="btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Employee
        </a>
      </div>

      <div class="filters">
        <div class="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearch()"
            placeholder="Search employees by name, department, role..."
          />
        </div>
        <select [(ngModel)]="selectedDepartment" (ngModelChange)="onFilter()" class="filter-select">
          <option value="All">All Departments</option>
          <option *ngFor="let dept of departments" [value]="dept">{{ dept }}</option>
        </select>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Role</th>
              <th>Email</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of filteredEmployees()">
              <td>
                <div class="emp-info">
                  <div class="emp-avatar">{{ emp.name[0] }}</div>
                  <span class="emp-name">{{ emp.name }}</span>
                </div>
              </td>
              <td><span class="badge" [style.background]="getDeptColor(emp.department)">{{ emp.department }}</span></td>
              <td>{{ emp.role }}</td>
              <td class="email">{{ emp.email }}</td>
              <td>{{ emp.joiningDate }}</td>
              <td>
                <div class="actions">
                  <a [routerLink]="[emp.id]" class="btn-icon" title="View Details">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  </a>
                  <a [routerLink]="['edit', emp.id]" class="btn-icon" title="Edit">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </a>
                  <button (click)="deleteEmployee(emp)" class="btn-icon btn-delete" title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="filteredEmployees().length === 0">
              <td colspan="6" class="empty-state">No employees found matching your criteria</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div *ngIf="showDeleteConfirm" class="modal-overlay" (click)="cancelDelete()">
        <div class="modal" (click)="$event.stopPropagation()">
          <h3>Confirm Delete</h3>
          <p>Are you sure you want to delete <strong>{{ employeeToDelete?.name }}</strong>? This action cannot be undone.</p>
          <div class="modal-actions">
            <button class="btn-secondary" (click)="cancelDelete()">Cancel</button>
            <button class="btn-danger" (click)="confirmDelete()">Delete Employee</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 1200px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .page-header h1 {
      font-size: 24px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 4px 0;
    }

    .page-header p {
      color: #64748b;
      font-size: 14px;
      margin: 0;
    }

    .btn-primary {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: background 0.2s;
    }

    .btn-primary:hover {
      background: #1d4ed8;
    }

    .filters {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;
    }

    .search-box {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 10px;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 0 14px;
      color: #94a3b8;
    }

    .search-box input {
      flex: 1;
      border: none;
      padding: 11px 0;
      font-size: 14px;
      outline: none;
      color: #1e293b;
      background: transparent;
    }

    .filter-select {
      padding: 11px 14px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-size: 14px;
      color: #334155;
      background: #fff;
      cursor: pointer;
      outline: none;
    }

    .table-card {
      background: #fff;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th {
      text-align: left;
      padding: 14px 16px;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }

    td {
      padding: 14px 16px;
      font-size: 14px;
      color: #334155;
      border-bottom: 1px solid #f1f5f9;
    }

    .emp-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .emp-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #e0e7ff;
      color: #2563eb;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
    }

    .emp-name {
      font-weight: 600;
      color: #1e293b;
    }

    .badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      color: #fff;
    }

    .email {
      color: #64748b;
      font-size: 13px;
    }

    .actions {
      display: flex;
      gap: 6px;
    }

    .btn-icon {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #fff;
      color: #64748b;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }

    .btn-icon:hover {
      background: #f1f5f9;
      color: #2563eb;
      border-color: #bfdbfe;
    }

    .btn-delete:hover {
      background: #fef2f2;
      color: #dc2626;
      border-color: #fecaca;
    }

    .empty-state {
      text-align: center;
      padding: 40px !important;
      color: #94a3b8;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal {
      background: #fff;
      border-radius: 12px;
      padding: 28px;
      width: 420px;
      max-width: 90%;
    }

    .modal h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 10px 0;
      color: #1e293b;
    }

    .modal p {
      font-size: 14px;
      color: #64748b;
      margin: 0 0 20px 0;
    }

    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }

    .btn-secondary {
      padding: 9px 18px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: #fff;
      color: #334155;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
    }

    .btn-danger {
      padding: 9px 18px;
      border: none;
      border-radius: 8px;
      background: #dc2626;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-danger:hover {
      background: #b91c1c;
    }
  `],
})
export class EmployeeListComponent {
  private employeeService = inject(EmployeeService);

  searchQuery = '';
  selectedDepartment: Department | 'All' = 'All';
  departments = DEPARTMENTS;
  totalCount = this.employeeService.totalCount;
  departmentCounts = this.employeeService.departmentCounts;

  showDeleteConfirm = false;
  employeeToDelete: Employee | null = null;

  filteredEmployees = computed(() => {
    const byDept = this.employeeService.filterByDepartment(this.selectedDepartment);
    if (!this.searchQuery.trim()) return byDept;
    return this.employeeService.searchEmployees(this.searchQuery);
  });

  onSearch(): void {}
  onFilter(): void {}

  deleteEmployee(emp: Employee): void {
    this.employeeToDelete = emp;
    this.showDeleteConfirm = true;
  }

  confirmDelete(): void {
    if (this.employeeToDelete) {
      this.employeeService.deleteEmployee(this.employeeToDelete.id);
    }
    this.showDeleteConfirm = false;
    this.employeeToDelete = null;
  }

  cancelDelete(): void {
    this.showDeleteConfirm = false;
    this.employeeToDelete = null;
  }

  getDeptColor(dept: string): string {
    const colors: Record<string, string> = {
      Engineering: '#2563eb',
      Marketing: '#8b5cf6',
      Finance: '#22c55e',
      HR: '#f59e0b',
      Sales: '#ef4444',
      Operations: '#06b6d4',
    };
    return colors[dept] || '#64748b';
  }
}
