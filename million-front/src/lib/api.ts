const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:7090/api";

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token") || null;

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const response = await res.json();
  if (!res.ok) {
    throw new Error(response.message || "Error en la solicitud");
  }

  return response;
}
