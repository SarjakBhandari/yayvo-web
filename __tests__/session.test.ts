import { readSessionUser } from "@/lib/session";

describe("readSessionUser", () => {
  it("reads a valid admin session", () => {
    expect(
      readSessionUser(
        JSON.stringify({
          id: "admin-id",
          email: "admin@example.com",
          role: "admin",
        }),
      ),
    ).toEqual({
      id: "admin-id",
      email: "admin@example.com",
      role: "admin",
    });
  });

  it("rejects malformed or incomplete session data", () => {
    expect(readSessionUser("not-json")).toBeNull();
    expect(readSessionUser(JSON.stringify({ role: "admin" }))).toBeNull();
  });
});
