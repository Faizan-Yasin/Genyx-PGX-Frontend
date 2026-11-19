export type UserRole = "patient" | "admin"

export interface LoginRequest {
  email: string
  password: string
}

export interface UserInfo {
  id: string
  email: string
  role: UserRole
  first_name: string | null
  last_name: string | null
  patient_id: string | null
}

export interface LoginResponse {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
  user: UserInfo
}