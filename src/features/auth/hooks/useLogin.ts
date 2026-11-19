import { useMutation, useQueryClient } from "@tanstack/react-query"

import { loginApi } from "../api/authApi"
import { AUTH_QUERY_KEY } from "./useCurrentUser"

import type { LoginRequest } from "../types/authTypes"

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => loginApi(credentials),

    onSuccess: (user) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, user)
    },
  })
}