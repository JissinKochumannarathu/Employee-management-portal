import { Injectable, signal, computed } from '@angular/core';
import { Leave, LeaveStatus } from '../../../../shared/src/lib/models/leave.model';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private leaves = signal<Leave[]>(this.generateMockData());

  allLeaves = this.leaves.asReadonly();

  pendingCount = computed(() => this.leaves().filter((l) => l.status === 'Pending').length);
  approvedCount = computed(() => this.leaves().filter((l) => l.status === 'Approved').length);
  rejectedCount = computed(() => this.leaves().filter((l) => l.status === 'Rejected').length);
  totalCount = computed(() => this.leaves().length);

  getLeavesByEmployee(employeeId: number): Leave[] {
    return this.leaves().filter((l) => l.employeeId === employeeId);
  }

  getPendingLeaves(): Leave[] {
    return this.leaves().filter((l) => l.status === 'Pending');
  }

  applyLeave(leave: Omit<Leave, 'id' | 'status' | 'appliedOn'>): Leave {
    const newLeave: Leave = {
      ...leave,
      id: this.generateId(),
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0],
    };
    this.leaves.update((list) => [...list, newLeave]);
    return newLeave;
  }

  approveLeave(id: number, approvedBy: string): void {
    this.leaves.update((list) =>
      list.map((l) => (l.id === id ? { ...l, status: 'Approved' as LeaveStatus, approvedBy } : l))
    );
  }

  rejectLeave(id: number, approvedBy: string, comments?: string): void {
    this.leaves.update((list) =>
      list.map((l) =>
        l.id === id ? { ...l, status: 'Rejected' as LeaveStatus, approvedBy, comments } : l
      )
    );
  }

  cancelLeave(id: number): void {
    this.leaves.update((list) =>
      list.map((l) => (l.id === id ? { ...l, status: 'Cancelled' as LeaveStatus } : l))
    );
  }

  private generateId(): number {
    const ids = this.leaves().map((l) => l.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  }

  private generateMockData(): Leave[] {
    return [
      { id: 1, employeeId: 1, employeeName: 'Emily Rodriguez', fromDate: '2026-07-20', toDate: '2026-07-22', leaveType: 'Annual', reason: 'Family vacation', status: 'Approved', appliedOn: '2026-07-01', approvedBy: 'Mike Chen' },
      { id: 2, employeeId: 3, employeeName: 'Ava Thompson', fromDate: '2026-07-25', toDate: '2026-07-25', leaveType: 'Sick', reason: 'Doctor appointment', status: 'Pending', appliedOn: '2026-07-15' },
      { id: 3, employeeId: 5, employeeName: 'Sophia Lee', fromDate: '2026-08-01', toDate: '2026-08-05', leaveType: 'Casual', reason: 'Personal work', status: 'Pending', appliedOn: '2026-07-14' },
      { id: 4, employeeId: 4, employeeName: 'Liam Martinez', fromDate: '2026-07-10', toDate: '2026-07-12', leaveType: 'Sick', reason: 'Not feeling well', status: 'Approved', appliedOn: '2026-07-09', approvedBy: 'Sarah Johnson' },
      { id: 5, employeeId: 2, employeeName: 'James Wilson', fromDate: '2026-07-18', toDate: '2026-07-19', leaveType: 'Casual', reason: 'Wedding attendance', status: 'Rejected', appliedOn: '2026-07-12', approvedBy: 'Sarah Johnson', comments: 'Team deadline this week' },
      { id: 6, employeeId: 6, employeeName: 'Noah Garcia', fromDate: '2026-08-10', toDate: '2026-08-12', leaveType: 'Annual', reason: 'Short trip', status: 'Pending', appliedOn: '2026-07-16' },
      { id: 7, employeeId: 1, employeeName: 'Emily Rodriguez', fromDate: '2026-06-05', toDate: '2026-06-05', leaveType: 'Sick', reason: 'Migraine', status: 'Approved', appliedOn: '2026-06-05', approvedBy: 'Mike Chen' },
    ];
  }
}
