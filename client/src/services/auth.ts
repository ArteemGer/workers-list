import instance from "./api";
import type { AuthResponse } from "../types/employee";

export const registerUser = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const response = await instance.post<AuthResponse>("/auth/register", {
    email,
    password,
  });

  return response.data;
};

export const loginUser = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const response = await instance.post<AuthResponse>("/auth/login", {
    email,
    password,
  });

  return response.data;
};
