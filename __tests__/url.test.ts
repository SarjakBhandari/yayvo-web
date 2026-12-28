import { apiUrl, normalizeApiBaseUrl } from "../lib/url";

describe("API URL construction", () => {
  it("removes trailing slashes from the configured backend origin", () => {
    expect(normalizeApiBaseUrl("https://api.example.com///")).toBe("https://api.example.com");
  });

  it("joins API paths without producing a double slash", () => {
    expect(apiUrl("/api/products/author/123", "https://api.example.com/")).toBe(
      "https://api.example.com/api/products/author/123",
    );
  });
});
