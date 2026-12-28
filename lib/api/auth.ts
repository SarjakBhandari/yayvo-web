import type { AuthResponse } from "@/app/types/auth";
import { fetchBackend } from "./backend-fetch";
import { API } from "./endpoints";

type AuthApiResponse = {
  success?: boolean;
  token?: string;
  user?: AuthResponse["user"];
  message?: string;
};

function isAuthApiResponse(value: unknown): value is AuthApiResponse {
  if (typeof value !== "object" || value === null) return false;

  const data = value as Record<string, unknown>;
  const user = data.user;
  const validUser =
    user === undefined ||
    (typeof user === "object" &&
      user !== null &&
      "id" in user &&
      typeof user.id === "string" &&
      "email" in user &&
      typeof user.email === "string" &&
      "role" in user &&
      typeof user.role === "string");

  return (
    (data.success === undefined || typeof data.success === "boolean") &&
    (data.token === undefined || typeof data.token === "string") &&
    (data.message === undefined || typeof data.message === "string") &&
    validUser
  );
}

const postAuthRequest = async (endpoint: string, data: unknown) => {
  const response = await fetchBackend(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`Request failed with status code ${response.status}`);
  }

  const responseData: unknown = await response.json();
  if (!isAuthApiResponse(responseData)) {
    throw new Error("Unexpected response from authentication API.");
  }

  if (!response.ok) {
    throw new Error(
      responseData.message ||
        `Request failed with status code ${response.status}`,
    );
  }

  return responseData;
};

export const registerConsumer = async (registerData: unknown) => {
  return postAuthRequest(API.AUTH.REGISTER_C, registerData);
};

export const registerRetailer = async (registerData: unknown) => {
  return postAuthRequest(API.AUTH.REGISTER_R, registerData);
};

export const login = async (loginData: unknown) => {
  return postAuthRequest(API.AUTH.LOGIN, loginData);
};
export const requestPasswordReset = async (email: string) => {
  return postAuthRequest(API.AUTH.REQUEST_PASSWORD_RESET, { email });
};
export const resetPassword = async (token: string, newPassword: string) => {
  const url = API.AUTH.RESET_PASSWORD.replace(":token", token);
  return postAuthRequest(url, { newPassword });
};
