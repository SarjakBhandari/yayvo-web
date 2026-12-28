const DEFAULT_API_BASE_URL = "http://localhost:5050";

export function normalizeApiBaseUrl(baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL) {
  return (baseUrl?.trim() || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
}

export function apiUrl(path: string, baseUrl?: string) {
  return `${normalizeApiBaseUrl(baseUrl)}/${path.replace(/^\/+/, "")}`;
}

export function absoluteImageUrl(path?: string) {
  if (!path) return "/placeholder.png";
  if (/^https?:\/\//i.test(path)) return path;
  return apiUrl(path);
}
