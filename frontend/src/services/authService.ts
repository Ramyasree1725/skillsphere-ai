import { apiClient } from "./api";
import { AuthUser, UserRole } from "@/types";

interface AuthResponse {
  success: boolean;
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export async function loginRequest(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/auth/login", payload);
  return data;
}

export async function registerRequest(payload: {
  name: string;
  email: string;
  password: string;
  role: Exclude<UserRole, "admin">;
}): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/auth/register", payload);
  return data;
}

export async function fetchDashboardOverview(): Promise<{
  role: UserRole;
  metrics: Record<string, string | number>;
}> {
  const { data } = await apiClient.get<{
    success: boolean;
    role: UserRole;
    metrics: Record<string, string | number>;
  }>("/dashboard/overview");
  return { role: data.role, metrics: data.metrics };
}
