export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Hashed
  role: "member" | "trainer" | "manager";
  specialization?: string;
  createdAt: string;
  lastLogin?: string;
  isFirstLogin: boolean;
  sanctions: Sanction[];
}

export interface Sanction {
  id: string;
  userId: string;
  type: "avertissement" | "blâme" | "exclusion_temporaire" | "exclusion_définitive";
  reason: string;
  date: string;
  issuedBy: string;
  issuedById: string;
  duration?: string;
  isRead: boolean;
}

export interface Report {
  id: string;
  reporterId?: string; // Optional for anonymous reports
  reporterName?: string;
  reportedUser?: string;
  category: "comportement" | "règlement" | "autre";
  description: string;
  evidence?: string;
  date: string;
  status: "pending" | "reviewed" | "resolved";
}

export interface AbsenceRequest {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  reason: string;
  category: "maladie" | "personnel" | "formation" | "autre";
  evidence?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: Omit<User, "password">;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  role: "member" | "trainer" | "manager";
  specialization?: string;
}

export interface CreateUserResponse {
  user: Omit<User, "password">;
  temporaryPassword: string;
}
