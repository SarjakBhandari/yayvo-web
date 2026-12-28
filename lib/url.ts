export const API_BASE_URL = "https://yayvo-backend.bhandarisarjak.workers.dev";

export function normalizeApiBaseUrl(baseUrl = API_BASE_URL) {
  return baseUrl.replace(/\/+$/, "");
}

export function apiUrl(path: string, baseUrl?: string) {
  return `${normalizeApiBaseUrl(baseUrl)}/${path.replace(/^\/+/, "")}`;
}

export function absoluteImageUrl(path?: string) {
  if (!path) return "/placeholder.png";
  if (/^https?:\/\//i.test(path)) return path;
  return apiUrl(path);
}
