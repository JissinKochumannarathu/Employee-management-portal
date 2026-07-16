import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@shared/services';

interface DashboardCard {
  title: string;
  count: string;
  icon: string;
  color: string;
  route: string;
  trend: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {{ userName }}!</p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card" *ngFor="let card of cards" [routerLink]="[card.route]" style="cursor: pointer">
          <div class="stat-header">
            <div class="stat-info">
              <span class="stat-title">{{ card.title }}</span>
              <span class="stat-count">{{ card.count }}</span>
            </div>
            <div class="stat-icon" [style.background]="card.color">
              <span [innerHTML]="card.icon"></span>
            </div>
          </div>
          <div class="stat-trend">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
              <polyline points="17 6 23 6 23 12"/>
            </svg>
            <span>{{ card.trend }}</span>
          </div>
        </div>
      </div>

      <div class="recent-section">
        <div class="recent-card">
          <h3>Recent Employees</h3>
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Join Date</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let emp of recentEmployees">
                  <td class="emp-name">{{ emp.name }}</td>
                  <td><span class="badge">{{ emp.department }}</span></td>
                  <td>{{ emp.role }}</td>
                  <td>{{ emp.joiningDate }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="recent-card">
          <h3>Quick Actions</h3>
          <div class="quick-actions">
            <a routerLink="/employees/add" class="action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>
              </svg>
              Add Employee
            </a>
            <a routerLink="/leaves/apply" class="action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/>
              </svg>
              Apply Leave
            </a>
            <a routerLink="/payroll" class="action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              View Payroll
            </a>
            <a routerLink="/reports" class="action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              View Reports
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 1400px;
    }

    .page-header {
      margin-bottom: 28px;
    }

    .page-header h1 {
      font-size: 26px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 4px 0;
    }

    .page-header p {
      color: #64748b;
      font-size: 15px;
      margin: 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 28px;
    }

    .stat-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #e2e8f0;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }

    .stat-info {
      display: flex;
      flex-direction: column;
    }

    .stat-title {
      font-size: 13px;
      color: #64748b;
      font-weight: 500;
      margin-bottom: 4px;
    }

    .stat-count {
      font-size: 28px;
      font-weight: 700;
      color: #1e293b;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #22c55e;
    }

    .recent-section {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 20px;
    }

    .recent-card {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #e2e8f0;
    }

    .recent-card h3 {
      font-size: 17px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 16px 0;
    }

    .table-container {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th {
      text-align: left;
      padding: 10px 12px;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 1px solid #e2e8f0;
    }

    td {
      padding: 12px;
      font-size: 14px;
      color: #334155;
      border-bottom: 1px solid #f1f5f9;
    }

    .emp-name {
      font-weight: 600;
      color: #1e293b;
    }

    .badge {
      background: #eff6ff;
      color: #2563eb;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      color: #1e293b;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: all 0.2s;
    }

    .action-btn:hover {
      background: #eff6ff;
      border-color: #bfdbfe;
      color: #2563eb;
    }

    @media (max-width: 968px) {
      .recent-section {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);

  userName = '';

  ngOnInit(): void {
    this.userName = this.authService.currentUser()?.name ?? '';
  }

  cards: DashboardCard[] = [
    {
      title: 'Total Employees',
      count: '156',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      color: '#2563eb',
      route: '/employees',
      trend: '+12% this month',
    },
    {
      title: 'Leave Requests',
      count: '23',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      color: '#f59e0b',
      route: '/leaves',
      trend: '8 pending',
    },
    {
      title: 'Payroll This Month',
      count: '$245K',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
      color: '#22c55e',
      route: '/payroll',
      trend: '+5% vs last month',
    },
    {
      title: 'Departments',
      count: '6',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>',
      color: '#8b5cf6',
      route: '/reports',
      trend: 'Active',
    },
  ];

  recentEmployees = [
    { name: 'Emily Rodriguez', department: 'Engineering', role: 'Senior Developer', joiningDate: '2026-06-15' },
    { name: 'James Wilson', department: 'Marketing', role: 'Marketing Lead', joiningDate: '2026-06-01' },
    { name: 'Ava Thompson', department: 'Finance', role: 'Accountant', joiningDate: '2026-05-20' },
    { name: 'Liam Martinez', department: 'HR', role: 'HR Coordinator', joiningDate: '2026-05-10' },
    { name: 'Sophia Lee', department: 'Sales', role: 'Sales Executive', joiningDate: '2026-04-28' },
  ];
}
