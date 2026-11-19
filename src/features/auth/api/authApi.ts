import { apiClient } from "../../../lib/apiClient"
import { tokenStorage } from "../../../lib/tokenStorage"

import type { LoginRequest, LoginResponse, UserInfo, } from "../types/authTypes"

export const loginApi = async (credentials: LoginRequest): Promise<UserInfo> => {
  const response = await apiClient.post<LoginResponse>("/api/auth/login", credentials)

  const { access_token, refresh_token, user } = response.data

  if (!access_token || !refresh_token) {
    throw new Error("Authentication tokens were not received.")
  }

  if (user.role !== "patient" && user.role !== "admin") {
    throw new Error("Your account does not have access to PGx.")
  }

  tokenStorage.setTokens(access_token, refresh_token)

  return user
}

export const getCurrentUserApi = async (): Promise<UserInfo> => {
  const response = await apiClient.get<UserInfo>("/api/auth/me")

  return response.data
}

export const logoutApi = async (): Promise<void> => {
  try {
    await apiClient.post("/api/auth/logout")
  } finally {
    tokenStorage.clearTokens()
  }
}