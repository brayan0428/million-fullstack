import { Property } from "@/interfaces/properties";
import { apiFetch } from "@/lib/api";

export async function getProperties(): Promise<Property[]> {
  return apiFetch<Property[]>("/properties", {
    method: "GET",
  });
}
