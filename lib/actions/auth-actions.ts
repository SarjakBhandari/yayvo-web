"use server";
import { AuthResponse } from "@/app/types/auth";
import { login, registerConsumer, registerRetailer, requestPasswordReset, resetPassword } from "../api/auth";
import { getAuthToken, setAuthToken, setUserData, clearAuthCookies } from "../cookie";
import { fetchBackend } from "../api/backend-fetch";
import { API } from "../api/endpoints";

function getResponseMessage(value: unknown) {
  if (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  ) {
    return value.message;
  }
  return undefined;
}

export const handleRegisterConsumer = async (
  formData: unknown,
): Promise<AuthResponse> => {
  try {
    const res = await registerConsumer(formData);

    if (!res.success) {
      return {
        success: false,
        message: res.message || "Registration Failed",
        token: "",
        user: { id: "", email: "", role: "" },
      };
    }

    if (!res.token || !res.user) {
      throw new Error("Registration response is missing token or user.");
    }

    return {
      success: true,
      token: res.token,
      user: res.user,
      message: "Registration Successful",
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Registration Failed",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  }
};

export const handleRegisterRetailer = async (
  formData: unknown,
): Promise<AuthResponse> => {
  try {
    const res = await registerRetailer(formData);

    if (!res.success) {
      return {
        success: false,
        message: res.message || "Registration Failed",
        token: "",
        user: { id: "", email: "", role: "" },
      };
    }

    if (!res.token || !res.user) {
      throw new Error("Registration response is missing token or user.");
    }

    return {
      success: true,
      token: res.token,
      user: res.user,
      message: "Registration Successful",
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Registration Failed",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  }
};

export const handleLogin = async (formData: unknown): Promise<AuthResponse> => {
  try {
    const res = await login(formData);

    if (res.success) {
      if (!res.token || !res.user) {
        throw new Error("Login response is missing token or user.");
      }

      await setAuthToken(res.token);
      await setUserData(res.user);

      return {
        success: true,
        token: res.token,
        user: res.user,
        message: "Login Successful",
      };
    }

    return {
      success: false,
      message: res.message || "Login Failed",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Login Failed",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  }
};

/**
 * Clears auth cookies and returns a consistent response.
 */
export const handleLogout = async (): Promise<AuthResponse> => {
  try {
    await clearAuthCookies();

    return {
      success: true,
      message: "Logout Successful",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Logout Failed",
      token: "",
      user: { id: "", email: "", role: "" },
    };
  }
};

export const updateProfile = async (formData: FormData) => {
  const token = await getAuthToken();
  const headers = new Headers();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetchBackend(API.AUTH.updateProfile, {
    method: "PUT",
    headers,
    body: formData,
    cache: "no-store",
  });
  const responseData: unknown = await response.json();

  if (!response.ok) {
    throw new Error(
      getResponseMessage(responseData) ||
        `Request failed with status code ${response.status}`,
    );
  }

  return responseData;
};

export const handleRequestPasswordReset = async (email: string) => {
  try {
    const res = await requestPasswordReset(email);
    return { success: true, message: res.message || "Reset link sent" };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Password reset request failed",
    };
  }
};
export const handleResetPassword = async (
  token: string,
  newPassword: string,
) => {
  try {
    const res = await resetPassword(token, newPassword);
    return {
      success: true,
      message: res.message || "Password reset successful",
    };
  } catch (err: unknown) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Password reset failed",
    };
  }
};
