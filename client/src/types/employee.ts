export interface Employee {
  id: number;
  full_name: string;
  position: string;
  department: string;
}

export interface CreateEmployeeData {
  fullName: string;
  position: string;
  department: string;
}

export interface User {
  id: number;
  email: string;
}

export interface AuthResponse {
  message: string;
  token?: string;
  user: User;
}
