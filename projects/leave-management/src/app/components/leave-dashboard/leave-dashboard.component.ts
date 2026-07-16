import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaveService } from '../../services/leave.service';
import { Leave } from '../../../../../shared/src/lib/models/leave.model';

@Component({
  selector: 'app-leave-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Leave Management</h1>
          <p>Overview of all leave activities</p>
        </div>
        <div class="header-actions">
          <a routerLink="apply" class="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Apply Leave
          </a>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card pending">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-count">{{ leaveService.pendingCount() }}</span>
            <span class="stat-label">Pending</span>
          </div>
        </div>
        <div class="stat-card approved">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-count">{{ leaveService.approvedCount() }}</span>
            <span class="stat-label">Approved</span>
          </div>
        </div>
        <div class="stat-card rejected">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-count">{{ leaveService.rejectedCount() }}</span>
            <span class="stat-label">Rejected</span>
          </div>
        </div>
        <div class="stat-card total">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-count">{{ leaveService.totalCount() }}</span>
            <span class="stat-label">Total</span>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h3>Recent Leave Requests</h3>
          <a routerLink="requests" class="view-all">View All</a>
        </div>
        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Status</th>
                <th>Applied</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let leave of recentLeaves()">
                <td class="emp-name">{{ leave.employeeName }}</td>
                <td><span class="type-badge">{{ leave.leaveType }}</span></td>
                <td>{{ leave.fromDate }}</td>
                <td>{{ leave.toDate }}</td>
                <td>
                  <span class="status-badge" [class]="getStatusClass(leave.status)">{{ leave.status }}</span>
                </td>
                <td>{{ leave.appliedOn }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 1100px; }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }
    .page-header h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; }
    .page-header p { color: #64748b; font-size: 14px; margin: 0; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 20px; background: #2563eb; color: #fff; border: none;
      border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; text-decoration: none;
      transition: background 0.2s;
    }
    .btn-primary:hover { background: #1d4ed8; }
    .header-actions { display: flex; gap: 12px; }

    .stats-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 28px;
    }
    .stat-card {
      background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;
      display: flex; align-items: center; gap: 16px; transition: transform 0.2s;
    }
    .stat-card:hover { transform: translateY(-2px); }
    .stat-icon {
      width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
    }
    .pending .stat-icon { background: #fef3c7; color: #d97706; }
    .approved .stat-icon { background: #dcfce7; color: #16a34a; }
    .rejected .stat-icon { background: #fee2e2; color: #dc2626; }
    .total .stat-icon { background: #dbeafe; color: #2563eb; }
    .stat-count { font-size: 28px; font-weight: 700; color: #1e293b; display: block; line-height: 1; }
    .stat-label { font-size: 13px; color: #64748b; }

    .section { margin-bottom: 28px; }
    .section-header {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;
    }
    .section-header h3 { font-size: 17px; font-weight: 600; color: #1e293b; margin: 0; }
    .view-all { font-size: 13px; color: #2563eb; text-decoration: none; font-weight: 500; }
    .view-all:hover { text-decoration: underline; }

    .table-card { background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    th {
      text-align: left; padding: 14px 16px; font-size: 12px; font-weight: 600; color: #64748b;
      text-transform: uppercase; letter-spacing: 0.5px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
    }
    td { padding: 14px 16px; font-size: 14px; color: #334155; border-bottom: 1px solid #f1f5f9; }
    .emp-name { font-weight: 600; color: #1e293b; }
    .type-badge {
      background: #f1f5f9; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; color: #334155;
    }
    .status-badge.Pending { background: #fef3c7; color: #92400e; }
    .status-badge.Approved { background: #dcfce7; color: #166534; }
    .status-badge.Rejected { background: #fee2e2; color: #991b1b; }
    .status-badge.Cancelled { background: #f1f5f9; color: #475569; }
    .status-badge { padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
  `],
})
export class LeaveDashboardComponent {
  leaveService = inject(LeaveService);

  recentLeaves() {
    return this.leaveService.allLeaves().slice(-5).reverse();
  }

  getStatusClass(status: string): string {
    return status;
  }
}
