import { User, Sanction, Report, AbsenceRequest } from "@shared/types";

// In-memory data store (replace with database in production)
export class DataStore {
  private users: User[] = [];
  private sanctions: Sanction[] = [];
  private reports: Report[] = [];
  private absenceRequests: AbsenceRequest[] = [];

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default admin user
    const adminUser: User = {
      id: "admin-1",
      name: "Administrateur TSI",
      email: "admin@tsi.fr",
      password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
      role: "manager",
      specialization: "Administration",
      createdAt: new Date().toISOString(),
      isFirstLogin: false,
      sanctions: []
    };

    // Create a test member with sanctions
    const testMember: User = {
      id: "member-1",
      name: "Jean Dupont",
      email: "jean@tsi.fr",
      password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
      role: "member",
      createdAt: new Date().toISOString(),
      isFirstLogin: false,
      sanctions: []
    };

    // Create a test trainer
    const testTrainer: User = {
      id: "trainer-1",
      name: "Marie Martin",
      email: "marie@tsi.fr",
      password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
      role: "trainer",
      specialization: "Formateur Sécurité",
      createdAt: new Date().toISOString(),
      isFirstLogin: false,
      sanctions: []
    };

    this.users = [adminUser, testMember, testTrainer];

    // Add sample sanction
    const sampleSanction: Sanction = {
      id: "sanction-1",
      userId: "member-1",
      type: "avertissement",
      reason: "Retard répété lors des formations",
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      issuedBy: "Administrateur TSI",
      issuedById: "admin-1",
      isRead: false
    };

    this.sanctions = [sampleSanction];
  }

  // User methods
  getAllUsers(): Omit<User, "password">[] {
    return this.users.map(({ password, ...user }) => user);
  }

  getUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }

  addUser(user: User): void {
    this.users.push(user);
  }

  updateUser(id: string, updates: Partial<User>): boolean {
    const index = this.users.findIndex(user => user.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates };
      return true;
    }
    return false;
  }

  deleteUser(id: string): boolean {
    const index = this.users.findIndex(user => user.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  }

  // Sanction methods
  getSanctionsByUserId(userId: string): Sanction[] {
    return this.sanctions.filter(sanction => sanction.userId === userId);
  }

  addSanction(sanction: Sanction): void {
    this.sanctions.push(sanction);
  }

  markSanctionAsRead(sanctionId: string): boolean {
    const sanction = this.sanctions.find(s => s.id === sanctionId);
    if (sanction) {
      sanction.isRead = true;
      return true;
    }
    return false;
  }

  // Report methods
  getAllReports(): Report[] {
    return this.reports;
  }

  addReport(report: Report): void {
    this.reports.push(report);
  }

  updateReportStatus(id: string, status: Report["status"]): boolean {
    const report = this.reports.find(r => r.id === id);
    if (report) {
      report.status = status;
      return true;
    }
    return false;
  }

  // Absence request methods
  getAbsenceRequestsByUserId(userId: string): AbsenceRequest[] {
    return this.absenceRequests.filter(request => request.userId === userId);
  }

  getAllAbsenceRequests(): AbsenceRequest[] {
    return this.absenceRequests;
  }

  addAbsenceRequest(request: AbsenceRequest): void {
    this.absenceRequests.push(request);
  }

  updateAbsenceRequestStatus(id: string, status: AbsenceRequest["status"], reviewedBy?: string): boolean {
    const request = this.absenceRequests.find(r => r.id === id);
    if (request) {
      request.status = status;
      request.reviewedBy = reviewedBy;
      request.reviewedAt = new Date().toISOString();
      return true;
    }
    return false;
  }
}

export const dataStore = new DataStore();
