// services/auth.ts
import { LoginResponse } from "@/interfaces/auth";
import { apiFetch } from "@/lib/api";

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}
