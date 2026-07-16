export interface Leave {
  id: number;
  employeeId: number;
  employeeName: string;
  fromDate: string;
  toDate: string;
  leaveType: LeaveType;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
  approvedBy?: string;
  comments?: string;
}

export type LeaveType = 'Sick' | 'Casual' | 'Annual' | 'Maternity' | 'Paternity' | 'Unpaid';

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';

export const LEAVE_TYPES: LeaveType[] = [
  'Sick', 'Casual', 'Annual', 'Maternity', 'Paternity', 'Unpaid'
];
