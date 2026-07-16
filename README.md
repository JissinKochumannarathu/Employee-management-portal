# Employee Management Portal

A full-featured employee management system built with **Angular 22** using a **micro-frontend architecture** powered by **Webpack Module Federation**.

[![Angular](https://img.shields.io/badge/Angular-22-2563eb?logo=angular)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Module Federation](https://img.shields.io/badge/Module-Federation-8b5cf6)](https://webpack.js.org/concepts/module-federation/)

---

## Overview

The portal handles core HR operations across four independent domains: employee records, leave management, payroll processing, and analytics. Each domain is a standalone Angular application that composes together at runtime through Module Federation, with a shell application providing the host frame, authentication, and routing.

This project explores the practical application of micro-frontend patterns — independent deployability, runtime integration, shared dependencies, and cross-team isolation — within a realistic business domain.

### Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Shell (HOST)                      │
│                  Port 4200                           │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Login   │  │  Layout  │  │  Auth & Route      │  │
│  │          │  │ Navbar + │  │  Guards            │  │
│  │          │  │ Sidebar  │  │                    │  │
│  └──────────┘  └──────────┘  └───────────────────┘  │
├─────────────────────────────────────────────────────┤
│              Module Federation Remotes               │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐                 │
│  │ Employee     │  │ Leave        │                 │
│  │ Management   │  │ Management   │                 │
│  │ Port 4201    │  │ Port 4202    │                 │
│  └──────────────┘  └──────────────┘                 │
│  ┌──────────────┐  ┌──────────────┐                 │
│  │ Payroll      │  │ Reports      │                 │
│  │ Port 4203    │  │ Port 4204    │                 │
│  └──────────────┘  └──────────────┘                 │
├─────────────────────────────────────────────────────┤
│                Shared Library                       │
│     Models  ●  Auth Service  ●  Guards              │
└─────────────────────────────────────────────────────┘
```

---

## Features

### Authentication & Authorization
- JWT-mocked authentication with session persistence
- Role-based access control (Admin, Manager, Employee)
- Route guards protecting all authenticated routes
- Navigation filtered by user role

### Employee Management
- List view with search and department filtering
- Add, edit, and view employee profiles
- 12 mock employees across 6 departments
- Employee details with salary and contact info

### Leave Management
- Leave dashboard with pending/approved/rejected stats
- Apply for leave with type selection (Sick, Casual, Annual, Maternity, Paternity, Unpaid)
- Approve, reject, or cancel leave requests
- Approval workflow with comments

### Payroll
- Salary overview with department-wise breakdown
- Individual payslip generation with earnings/deductions detail
- Aggregated payroll metrics (total, average, per-department)

### Reports & Analytics
- Department distribution charts
- Employee headcount trends
- Leave and payroll summary statistics

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 22 |
| Language | TypeScript 6.0 |
| Architecture | Module Federation (Webpack) |
| Build | Angular CLI 22 + Vite-based builder |
| State Management | Angular Signals (fine-grained reactivity) |
| Routing | Angular Router with lazy-loaded remotes |
| Styling | CSS with component-scoped styles |
| Dev Server | Angular Dev Server (Vite) |
| Static Server | Node.js HTTP (minimal production server) |
| Formatting | Prettier |

---

## Project Structure

```
employee-management-portal/
├── projects/
│   ├── shell/                      # Host application (port 4200)
│   │   └── src/app/
│   │       ├── app.routes.ts       # Central route definitions
│   │       ├── components/
│   │       │   ├── login/          # Authentication form
│   │       │   ├── layout/         # Shell frame (navbar + sidebar + outlet)
│   │       │   ├── navbar/         # Top navigation bar
│   │       │   └── sidebar/        # Role-filtered sidebar navigation
│   │       └── pages/
│   │           ├── dashboard/      # KPI cards + recent employees
│   │           └── home/
│   │
│   ├── employee-management/        # Remote app (port 4201)
│   │   └── src/app/
│   │       ├── components/
│   │       │   ├── employee-list/      # Search, filter, CRUD list
│   │       │   ├── employee-form/      # Add/edit form
│   │       │   └── employee-details/   # Detail view
│   │       └── services/
│   │           └── employee.service.ts
│   │
│   ├── leave-management/           # Remote app (port 4202)
│   │   └── src/app/
│   │       ├── components/
│   │       │   ├── leave-dashboard/    # Stats and overview
│   │       │   ├── apply-leave/        # Leave application form
│   │       │   └── leave-requests/     # Approval/rejection list
│   │       └── services/
│   │           └── leave.service.ts
│   │
│   ├── payroll/                    # Remote app (port 4203)
│   │   └── src/app/
│   │       ├── components/
│   │       │   ├── payroll-dashboard/  # Salary overview
│   │       │   ├── salary-details/     # Department-wise breakdown
│   │       │   └── payslip/            # Individual payslip view
│   │       └── services/
│   │           └── payroll.service.ts
│   │
│   ├── reports/                    # Remote app (port 4204)
│   │   └── src/app/
│   │       └── components/
│   │           └── reports-dashboard/  # Charts and analytics
│   │
│   └── shared/                     # Shared library
│       └── src/lib/
│           ├── models/             # TypeScript interfaces & types
│           ├── services/           # AuthService (signal-based)
│           └── guards/             # Route guard
│
├── vite.config.js                  # Vite path aliases
├── angular.json                    # Multi-project Angular workspace
├── server.js                       # Minimal HTTP production server
└── tsconfig.json                   # TypeScript configuration with path aliases
```

---

## Data Model

```
User         (auth: username, password, role, department)
  └── Employee   (id, name, department, role, email, phone, salary, joining date)
  └── Leave      (type, dates, reason, status, approval flow)
  └── Salary     (basic, HRA, conveyance, medical, PF, tax, gross/net)
  └── Payslip    (earnings, deductions, net pay, bank details)
```

All data is mock-generated at the service layer, making the application fully self-contained with no external API dependencies.

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 11+

### Installation

```bash
git clone https://github.com/JissinKochumannarathu/Employee-management-portal.git
cd Employee-management-portal
npm install
```

### Development

Start the shell application (includes all remotes via static imports for dev mode):

```bash
npm start
```

Navigate to `http://localhost:4200`.

### Running as Micro-Frontends

For full Module Federation mode with each remote on its own port:

```bash
# Build and serve each app independently:
ng serve employee-management --port 4201
ng serve leave-management     --port 4202
ng serve payroll              --port 4203
ng serve reports              --port 4204

# Then serve the shell:
ng serve shell --port 4200
```

The shell will load remotes at runtime from `localhost:4201-4204/remoteEntry.js`.

### Production Build

```bash
npm run build
node server.js    # Serves from dist/shell/browser on port 4200
```

---

## Demo Credentials

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Manager | `manager` | `manager123` |
| Employee | `employee` | `employee123` |

Each role sees different navigation options and has different permission levels.

---

## Design Decisions

**Signals over RxJS BehaviorSubjects** — Angular 22 signals provide fine-grained reactivity with less boilerplate. The `AuthService` and all domain services use `signal()` and `computed()` for state management, eliminating manual subscription management.

**Module Federation for domain boundaries** — Each business domain (employees, leave, payroll, reports) is an independently buildable Angular application. This mirrors real-world team structures where different squads own different domains, enabling independent deployments and technology choices.

**Mock data layer with real service interfaces** — The service layer mimics real HTTP services in structure (CRUD methods, search, filtering, computed aggregations) while using in-memory mock data. This keeps the project self-contained but the service interfaces can be swapped to real HTTP calls by replacing the method bodies.

**Standalone components throughout** — No NgModules. All components are standalone, using Angular's new `imports` array pattern for dependencies. This reduces boilerplate and aligns with Angular's current best practices.

**Shared library via path aliases** — Domain models, auth logic, and route guards are centralized in `projects/shared` with TypeScript/Vite path aliases (`@shared/models`, `@shared/services`, `@shared/guards`). This avoids code duplication while keeping the shared surface minimal.

---

## Roadmap

- [ ] Replace mock services with actual HTTP backend (NestJS or Express)
- [ ] Add unit tests with Vitest for services and components
- [ ] Implement proper E2E testing with Playwright
- [ ] Add form validation with reactive forms
- [ ] Implement pagination for large employee lists
- [ ] Add file upload for employee documents/avatars
- [ ] Implement notification system for leave approvals
- [ ] Add dark mode support
