export interface User {
  id: number;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  department: string;
  email: string;
  avatar?: string;
}

export type UserRole = 'admin' | 'manager' | 'employee';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}
