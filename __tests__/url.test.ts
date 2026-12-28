import { API_BASE_URL, apiUrl, normalizeApiBaseUrl } from "../lib/url";

describe("API URL construction", () => {
  it("uses the production backend as the hardcoded API base", () => {
    expect(normalizeApiBaseUrl()).toBe(
      "https://yayvo-backend.bhandarisarjak.workers.dev",
    );
    expect(API_BASE_URL).toBe(normalizeApiBaseUrl());
  });

  it("removes trailing slashes from the configured backend origin", () => {
    expect(normalizeApiBaseUrl("https://api.example.com///")).toBe("https://api.example.com");
  });

  it("joins API paths without producing a double slash", () => {
    expect(apiUrl("/api/products/author/123", "https://api.example.com/")).toBe(
      "https://api.example.com/api/products/author/123",
    );
  });
});
