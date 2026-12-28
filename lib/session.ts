export type SessionUser = {
  id: string;
  email: string;
  role: string;
};

export function readSessionUser(serializedUser: string | undefined): SessionUser | null {
  if (!serializedUser) return null;

  try {
    const user: unknown = JSON.parse(serializedUser);
    if (
      typeof user === "object" &&
      user !== null &&
      "id" in user &&
      typeof user.id === "string" &&
      "email" in user &&
      typeof user.email === "string" &&
      "role" in user &&
      typeof user.role === "string"
    ) {
      return {
        id: user.id,
        email: user.email,
        role: user.role,
      };
    }
  } catch {
    return null;
  }

  return null;
}
