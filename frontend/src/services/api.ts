import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("skillsphere_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface PlatformHealth {
  status: string;
  service: string;
  environment: string;
  modulesRegistered: number;
  aiServiceStatus: string;
}

export async function fetchPlatformHealth(): Promise<PlatformHealth> {
  const { data } = await apiClient.get<PlatformHealth>("/health");
  return data;
}
