// ACTUAL API CALLS

import { apiUrl } from "@/lib/url";
import { API } from "./endpoints";

const postAuthRequest = async (endpoint: string, data: unknown) => {
  const response = await fetch(apiUrl(endpoint), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  if (!response.headers.get("content-type")?.includes("application/json")) {
    const requestTarget =
      response.status === 404 ? ` at ${response.url}` : "";
    throw new Error(
      `Request failed with status code ${response.status}${requestTarget}`,
    );
  }

  const responseData = await response.json();
  if (!response.ok) {
    const requestTarget =
      response.status === 404 ? ` at ${response.url}` : "";
    throw new Error(
      responseData.message ||
        `Request failed with status code ${response.status}${requestTarget}`,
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
