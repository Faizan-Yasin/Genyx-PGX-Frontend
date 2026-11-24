import {
  createContext,
  useContext,
  type PropsWithChildren,
} from "react"

import type { LoginRequest, UserInfo } from "../types/authTypes"

import { useCurrentUser } from "../hooks/useCurrentUser"
import { useLogin } from "../hooks/useLogin"
import { useLogout } from "../hooks/useLogout"

interface AuthContextType {
  user: UserInfo | null
  isAuthenticated: boolean
  isLoading: boolean
  isLoggingIn: boolean
  isLoggingOut: boolean
  login: (credentials: LoginRequest) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const currentUserQuery = useCurrentUser()
  const loginMutation = useLogin()
  const logoutMutation = useLogout()

  const user = currentUserQuery.data ?? null

  const login = async (credentials: LoginRequest): Promise<void> => {
    await loginMutation.mutateAsync(credentials)
  }

  const logout = async (): Promise<void> => {
    await logoutMutation.mutateAsync()
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: Boolean(user),
    isLoading: currentUserQuery.isLoading,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}