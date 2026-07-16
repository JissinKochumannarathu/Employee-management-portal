import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../../../../shared/src/lib/models/employee.model';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container" *ngIf="employee(); else notFound">
      <a routerLink=".." class="back-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Employees
      </a>

      <div class="detail-header">
        <div class="profile-section">
          <div class="profile-avatar">{{ employee()!.name[0] }}</div>
          <div class="profile-info">
            <h1>{{ employee()!.name }}</h1>
            <p>{{ employee()!.role }}</p>
            <span class="badge">{{ employee()!.department }}</span>
          </div>
        </div>
        <a [routerLink]="['..', 'edit', employee()!.id]" class="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Edit Employee
        </a>
      </div>

      <div class="detail-grid">
        <div class="detail-card">
          <h3>Personal Information</h3>
          <div class="info-list">
            <div class="info-item">
              <span class="info-label">Full Name</span>
              <span class="info-value">{{ employee()!.name }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Email</span>
              <span class="info-value">{{ employee()!.email }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Phone</span>
              <span class="info-value">{{ employee()!.phone || 'Not provided' }}</span>
            </div>
          </div>
        </div>

        <div class="detail-card">
          <h3>Employment Details</h3>
          <div class="info-list">
            <div class="info-item">
              <span class="info-label">Department</span>
              <span class="info-value">{{ employee()!.department }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Role</span>
              <span class="info-value">{{ employee()!.role }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Joining Date</span>
              <span class="info-value">{{ employee()!.joiningDate }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Employee ID</span>
              <span class="info-value">#{{ employee()!.id }}</span>
            </div>
          </div>
        </div>

        <div class="detail-card" *ngIf="employee()!.salary">
          <h3>Compensation</h3>
          <div class="info-list">
            <div class="info-item">
              <span class="info-label">Annual Salary</span>
              <span class="info-value salary">{{ employee()!.salary | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Monthly Salary</span>
              <span class="info-value">{{ ((employee()!.salary ?? 0) / 12) | currency:'USD':'symbol':'1.0-0' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #notFound>
      <div class="not-found">
        <h2>Employee Not Found</h2>
        <p>The employee you're looking for doesn't exist or has been removed.</p>
        <a routerLink=".." class="btn-primary">Back to Employee List</a>
      </div>
    </ng-template>
  `,
  styles: [`
    .page-container {
      max-width: 900px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #64748b;
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 20px;
      transition: color 0.2s;
    }

    .back-link:hover {
      color: #2563eb;
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 28px;
    }

    .profile-section {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .profile-avatar {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      font-weight: 700;
    }

    .profile-info h1 {
      font-size: 24px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 4px 0;
    }

    .profile-info p {
      color: #64748b;
      font-size: 15px;
      margin: 0 0 8px 0;
    }

    .badge {
      display: inline-block;
      padding: 4px 12px;
      background: #eff6ff;
      color: #2563eb;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }

    .btn-primary {
      display: inline-flex;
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

    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    .detail-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #e2e8f0;
    }

    .detail-card h3 {
      font-size: 15px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 16px 0;
      padding-bottom: 12px;
      border-bottom: 1px solid #f1f5f9;
    }

    .info-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .info-label {
      font-size: 13px;
      color: #64748b;
    }

    .info-value {
      font-size: 14px;
      color: #1e293b;
      font-weight: 500;
    }

    .salary {
      color: #2563eb;
      font-weight: 600;
    }

    .not-found {
      text-align: center;
      padding: 60px 20px;
    }

    .not-found h2 {
      font-size: 22px;
      color: #1e293b;
      margin: 0 0 8px 0;
    }

    .not-found p {
      color: #64748b;
      margin: 0 0 20px 0;
    }

    @media (max-width: 768px) {
      .detail-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class EmployeeDetailsComponent {
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);

  employee = signal<Employee | undefined>(undefined);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.employee.set(this.employeeService.getEmployeeById(+id));
    }
  }
}
