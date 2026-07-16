import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { User, AuthState } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private state = signal<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
  });

  readonly isAuthenticated = computed(() => this.state().isAuthenticated);
  readonly currentUser = computed(() => this.state().user);
  readonly userRole = computed(() => this.state().user?.role ?? null);

  private mockUsers: User[] = [
    { id: 1, username: 'admin', password: 'admin123', name: 'Sarah Johnson', role: 'admin', department: 'IT', email: 'sarah@company.com' },
    { id: 2, username: 'manager', password: 'manager123', name: 'Mike Chen', role: 'manager', department: 'Engineering', email: 'mike@company.com' },
    { id: 3, username: 'employee', password: 'employee123', name: 'John Doe', role: 'employee', department: 'Engineering', email: 'john@company.com' },
  ];

  constructor(private router: Router) {
    const saved = sessionStorage.getItem('auth');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.state.set(parsed);
      } catch {
        sessionStorage.removeItem('auth');
      }
    }
  }

  login(username: string, password: string): boolean {
    const user = this.mockUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      const authState: AuthState = {
        isAuthenticated: true,
        user,
        token: 'mock-jwt-token-' + Date.now(),
      };
      this.state.set(authState);
      sessionStorage.setItem('auth', JSON.stringify(authState));
      return true;
    }
    return false;
  }

  logout(): void {
    this.state.set({ isAuthenticated: false, user: null, token: null });
    sessionStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean {
    return this.state().user?.role === 'admin';
  }

  isManager(): boolean {
    const role = this.state().user?.role;
    return role === 'admin' || role === 'manager';
  }
}
