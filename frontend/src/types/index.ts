export type UserRole = "student" | "trainer" | "recruiter" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface ModuleDefinition {
  id: number;
  slug: string;
  title: string;
  category: "Core" | "Learning" | "AI & Coding" | "Career" | "Community & Admin";
  description: string;
  path: string;
  roles: UserRole[];
  apiEndpoint: string;
  phase: number;
}
