import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LeaveService } from '../../services/leave.service';
import { Leave, LeaveStatus } from '../../../../../shared/src/lib/models/leave.model';

@Component({
  selector: 'app-leave-requests',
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

      <div class="page-header">
        <h1>Leave Requests</h1>
      </div>

      <div class="filters">
        <button
          *ngFor="let filter of statusFilters"
          (click)="activeFilter.set(filter)"
          class="filter-btn"
          [class.active]="activeFilter() === filter"
        >
          {{ filter === 'All' ? 'All Requests' : filter }}
          <span class="count-badge" *ngIf="filter !== 'All'">
            {{ getCount(filter) }}
          </span>
        </button>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Applied</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let leave of filteredLeaves()">
              <td class="emp-name">{{ leave.employeeName }}</td>
              <td><span class="type-badge">{{ leave.leaveType }}</span></td>
              <td>{{ leave.fromDate }}</td>
              <td>{{ leave.toDate }}</td>
              <td class="reason-cell">{{ leave.reason }}</td>
              <td>
                <span class="status-badge" [class]="getStatusClass(leave.status)">{{ leave.status }}</span>
              </td>
              <td>{{ leave.appliedOn }}</td>
              <td>
                <div class="actions" *ngIf="leave.status === 'Pending' && isManager()">
                  <button class="btn-approve" (click)="approveLeave(leave)">Approve</button>
                  <button class="btn-reject" (click)="rejectLeave(leave)">Reject</button>
                </div>
                <span *ngIf="leave.status !== 'Pending' && leave.approvedBy" class="reviewer">
                  by {{ leave.approvedBy }}
                </span>
                <span *ngIf="leave.status === 'Pending' && !isManager()" class="pending-text">
                  Awaiting approval
                </span>
              </td>
            </tr>
            <tr *ngIf="filteredLeaves().length === 0">
              <td colspan="8" class="empty-state">No leave requests found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 1200px; }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px; color: #64748b;
      text-decoration: none; font-size: 14px; margin-bottom: 16px; transition: color 0.2s;
    }
    .back-link:hover { color: #2563eb; }
    .page-header { margin-bottom: 20px; }
    .page-header h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0; }

    .filters { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
    .filter-btn {
      padding: 8px 18px; border: 1px solid #e2e8f0; border-radius: 8px; background: #fff;
      color: #64748b; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s;
    }
    .filter-btn:hover { border-color: #bfdbfe; color: #2563eb; }
    .filter-btn.active { background: #2563eb; color: #fff; border-color: #2563eb; }
    .count-badge {
      margin-left: 6px; padding: 1px 7px; background: rgba(255,255,255,0.3); border-radius: 10px; font-size: 11px;
    }

    .table-card { background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    th {
      text-align: left; padding: 14px 14px; font-size: 12px; font-weight: 600; color: #64748b;
      text-transform: uppercase; letter-spacing: 0.5px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
    }
    td { padding: 12px 14px; font-size: 14px; color: #334155; border-bottom: 1px solid #f1f5f9; }
    .emp-name { font-weight: 600; color: #1e293b; }
    .type-badge { background: #f1f5f9; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .reason-cell { max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .status-badge.Pending { background: #fef3c7; color: #92400e; }
    .status-badge.Approved { background: #dcfce7; color: #166534; }
    .status-badge.Rejected { background: #fee2e2; color: #991b1b; }
    .status-badge.Cancelled { background: #f1f5f9; color: #475569; }
    .status-badge { padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }

    .actions { display: flex; gap: 6px; }
    .btn-approve {
      padding: 5px 14px; border: none; border-radius: 6px; background: #16a34a; color: #fff;
      font-size: 12px; font-weight: 600; cursor: pointer; transition: background 0.2s;
    }
    .btn-approve:hover { background: #15803d; }
    .btn-reject {
      padding: 5px 14px; border: none; border-radius: 6px; background: #dc2626; color: #fff;
      font-size: 12px; font-weight: 600; cursor: pointer; transition: background 0.2s;
    }
    .btn-reject:hover { background: #b91c1c; }
    .reviewer { font-size: 12px; color: #94a3b8; }
    .pending-text { font-size: 12px; color: #f59e0b; }
    .empty-state { text-align: center; padding: 40px !important; color: #94a3b8; }
  `],
})
export class LeaveRequestsComponent {
  leaveService = inject(LeaveService);
  activeFilter = signal<LeaveStatus | 'All'>('All');
  statusFilters: (LeaveStatus | 'All')[] = ['All', 'Pending', 'Approved', 'Rejected', 'Cancelled'];

  filteredLeaves() {
    const filter = this.activeFilter();
    if (filter === 'All') return this.leaveService.allLeaves();
    return this.leaveService.allLeaves().filter((l) => l.status === filter);
  }

  getCount(status: LeaveStatus): number {
    return this.leaveService.allLeaves().filter((l) => l.status === status).length;
  }

  isManager(): boolean {
    return true;
  }

  approveLeave(leave: Leave): void {
    this.leaveService.approveLeave(leave.id, 'Current User');
  }

  rejectLeave(leave: Leave): void {
    this.leaveService.rejectLeave(leave.id, 'Current User', 'Not approved');
  }

  getStatusClass(status: string): string {
    return status;
  }
}
