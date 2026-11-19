import { useQuery } from "@tanstack/react-query"

import { getCurrentUserApi } from "../api/authApi"
import { tokenStorage } from "../../../lib/tokenStorage"

export const AUTH_QUERY_KEY = ["auth", "me"] as const

export function useCurrentUser() {
  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: getCurrentUserApi,

    enabled: Boolean(tokenStorage.getAccessToken()),

    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}