import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-reports-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Reports & Analytics</h1>
        <p>Organizational overview and key metrics</p>
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-label">Total Employees</span>
          <span class="stat-count">156</span>
          <span class="stat-trend positive">+12% vs last quarter</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Attendance Rate</span>
          <span class="stat-count">94.2%</span>
          <span class="stat-trend positive">+2.1% vs last month</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Avg. Tenure</span>
          <span class="stat-count">3.2 yrs</span>
          <span class="stat-trend">Stable</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Open Positions</span>
          <span class="stat-count">12</span>
          <span class="stat-trend negative">5 urgent</span>
        </div>
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <h3>Employees by Department</h3>
          <div class="bar-chart">
            <div class="bar-item" *ngFor="let item of departmentData">
              <div class="bar-label">
                <span>{{ item.label }}</span>
                <span>{{ item.value }}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" [style.width.%]="(item.value / maxDept) * 100" [style.background]="item.color"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="chart-card">
          <h3>Leave Distribution</h3>
          <div class="donut-container">
            <div class="donut-legend">
              <div class="legend-item" *ngFor="let item of leaveData">
                <span class="legend-dot" [style.background]="item.color"></span>
                <span class="legend-label">{{ item.label }}</span>
                <span class="legend-value">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="chart-card full-width">
          <h3>Recent Activity</h3>
          <div class="activity-list">
            <div class="activity-item" *ngFor="let act of activities">
              <div class="activity-icon" [style.background]="act.color">
                <span [innerHTML]="act.icon"></span>
              </div>
              <div class="activity-info">
                <span class="activity-text">{{ act.text }}</span>
                <span class="activity-time">{{ act.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { max-width: 1200px; }
    .page-header { margin-bottom: 24px; }
    .page-header h1 { font-size: 24px; font-weight: 700; color: #1e293b; margin: 0 0 4px 0; }
    .page-header p { color: #64748b; font-size: 14px; margin: 0; }

    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .stat-card {
      background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;
      display: flex; flex-direction: column; gap: 6px;
    }
    .stat-label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .stat-count { font-size: 30px; font-weight: 700; color: #1e293b; }
    .stat-trend { font-size: 12px; color: #94a3b8; }
    .stat-trend.positive { color: #16a34a; }
    .stat-trend.negative { color: #dc2626; }

    .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .chart-card {
      background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;
    }
    .chart-card.full-width { grid-column: 1 / -1; }
    .chart-card h3 { font-size: 16px; font-weight: 600; color: #1e293b; margin: 0 0 20px 0; }

    .bar-item { margin-bottom: 16px; }
    .bar-item:last-child { margin-bottom: 0; }
    .bar-label { display: flex; justify-content: space-between; font-size: 13px; color: #334155; margin-bottom: 6px; font-weight: 500; }
    .bar-track { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 4px; transition: width 0.8s ease; }

    .donut-container { padding: 10px 0; }
    .legend-item { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }
    .legend-item:last-child { border-bottom: none; }
    .legend-dot { width: 12px; height: 12px; border-radius: 50%; }
    .legend-label { flex: 1; font-size: 14px; color: #334155; }
    .legend-value { font-size: 14px; font-weight: 600; color: #1e293b; }

    .activity-list { display: flex; flex-direction: column; gap: 12px; }
    .activity-item { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
    .activity-item:last-child { border-bottom: none; }
    .activity-icon {
      width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
      color: #fff; flex-shrink: 0;
    }
    .activity-info { display: flex; flex-direction: column; gap: 2px; }
    .activity-text { font-size: 14px; color: #1e293b; font-weight: 500; }
    .activity-time { font-size: 12px; color: #94a3b8; }

    @media (max-width: 768px) {
      .charts-grid { grid-template-columns: 1fr; }
      .chart-card.full-width { grid-column: 1; }
    }
  `],
})
export class ReportsDashboardComponent {
  maxDept = 42;

  departmentData: ChartData[] = [
    { label: 'Engineering', value: 42, color: '#2563eb' },
    { label: 'Marketing', value: 24, color: '#8b5cf6' },
    { label: 'Finance', value: 18, color: '#22c55e' },
    { label: 'HR', value: 15, color: '#f59e0b' },
    { label: 'Sales', value: 35, color: '#ef4444' },
    { label: 'Operations', value: 22, color: '#06b6d4' },
  ];

  leaveData: ChartData[] = [
    { label: 'Annual Leave', value: 45, color: '#2563eb' },
    { label: 'Sick Leave', value: 28, color: '#dc2626' },
    { label: 'Casual Leave', value: 22, color: '#f59e0b' },
    { label: 'Maternity/Paternity', value: 8, color: '#8b5cf6' },
    { label: 'Unpaid Leave', value: 5, color: '#64748b' },
  ];

  activities = [
    {
      text: 'Emily Rodriguez was promoted to Senior Developer',
      time: '2 hours ago',
      color: '#2563eb',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
    },
    {
      text: 'New leave request from Sophia Lee',
      time: '4 hours ago',
      color: '#f59e0b',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg>',
    },
    {
      text: 'Payroll processed for July 2026',
      time: 'Yesterday',
      color: '#22c55e',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    },
    {
      text: 'New employee Noah Garcia joined Engineering',
      time: '2 days ago',
      color: '#8b5cf6',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>',
    },
    {
      text: 'Quarterly performance reviews scheduled',
      time: '3 days ago',
      color: '#ef4444',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    },
  ];
}
