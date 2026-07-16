import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LeaveService } from '../../services/leave.service';
import { LEAVE_TYPES } from '../../../../../shared/src/lib/models/leave.model';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page-container">
      <a routerLink=".." class="back-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Leave Dashboard
      </a>

      <h1>Apply for Leave</h1>

      <form (ngSubmit)="onSubmit()" #leaveForm="ngForm" class="leave-form">
        <div class="form-card">
          <div class="form-grid">
            <div class="form-group">
              <label for="employeeName">Employee Name *</label>
              <input type="text" id="employeeName" [(ngModel)]="form.employeeName" name="employeeName" required placeholder="Your name" />
            </div>
            <div class="form-group">
              <label for="employeeId">Employee ID *</label>
              <input type="number" id="employeeId" [(ngModel)]="form.employeeId" name="employeeId" required placeholder="Enter ID" />
            </div>
            <div class="form-group">
              <label for="leaveType">Leave Type *</label>
              <select id="leaveType" [(ngModel)]="form.leaveType" name="leaveType" required>
                <option value="">Select Type</option>
                <option *ngFor="let type of leaveTypes" [value]="type">{{ type }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="fromDate">From Date *</label>
              <input type="date" id="fromDate" [(ngModel)]="form.fromDate" name="fromDate" required />
            </div>
            <div class="form-group">
              <label for="toDate">To Date *</label>
              <input type="date" id="toDate" [(ngModel)]="form.toDate" name="toDate" required />
            </div>
            <div class="form-group full-width">
              <label for="reason">Reason *</label>
              <textarea id="reason" [(ngModel)]="form.reason" name="reason" required rows="3" placeholder="Please provide a reason for leave..."></textarea>
            </div>
          </div>
        </div>

        <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>
        <div *ngIf="successMessage" class="success-message">{{ successMessage }}</div>

        <div class="form-actions">
          <a routerLink=".." class="btn-secondary">Cancel</a>
          <button type="submit" class="btn-primary" [disabled]="!leaveForm.form.valid">Submit Leave Application</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .page-container { max-width: 700px; }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px; color: #64748b;
      text-decoration: none; font-size: 14px; margin-bottom: 16px; transition: color 0.2s;
    }
    .back-link:hover { color: #2563eb; }
    h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0 0 24px 0; }

    .form-card { background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0; margin-bottom: 20px; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .full-width { grid-column: 1 / -1; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { font-size: 13px; font-weight: 600; color: #334155; margin-bottom: 6px; }
    .form-group input, .form-group select, .form-group textarea {
      padding: 10px 14px; border: 1px solid #e2e8f0; border-radius: 8px;
      font-size: 14px; color: #1e293b; background: #f8fafc; outline: none;
      transition: border-color 0.2s; font-family: inherit; resize: vertical;
    }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
      border-color: #2563eb; background: #fff;
    }

    .error-message { background: #fef2f2; color: #dc2626; padding: 12px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; border: 1px solid #fecaca; }
    .success-message { background: #f0fdf4; color: #166534; padding: 12px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; border: 1px solid #bbf7d0; }

    .form-actions { display: flex; gap: 12px; justify-content: flex-end; }
    .btn-primary {
      padding: 11px 28px; background: #2563eb; color: #fff; border: none;
      border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s;
    }
    .btn-primary:hover:not(:disabled) { background: #1d4ed8; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-secondary {
      padding: 11px 28px; border: 1px solid #e2e8f0; border-radius: 8px;
      background: #fff; color: #334155; font-size: 14px; font-weight: 500; text-decoration: none; cursor: pointer;
    }
    .btn-secondary:hover { background: #f8fafc; }
  `],
})
export class ApplyLeaveComponent {
  private leaveService = inject(LeaveService);
  private router = inject(Router);

  leaveTypes = LEAVE_TYPES;
  errorMessage = '';
  successMessage = '';

  form = {
    employeeId: null as number | null,
    employeeName: '',
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: '',
  };

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.form.fromDate > this.form.toDate) {
      this.errorMessage = 'From date cannot be after To date.';
      return;
    }

    try {
      this.leaveService.applyLeave({
        employeeId: this.form.employeeId!,
        employeeName: this.form.employeeName,
        leaveType: this.form.leaveType as any,
        fromDate: this.form.fromDate,
        toDate: this.form.toDate,
        reason: this.form.reason,
      });
      this.successMessage = 'Leave application submitted successfully!';
      setTimeout(() => this.router.navigate(['..']), 1500);
    } catch {
      this.errorMessage = 'Failed to submit leave. Please try again.';
    }
  }
}
