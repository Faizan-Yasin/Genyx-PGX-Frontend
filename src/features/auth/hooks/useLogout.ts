import { useMutation, useQueryClient } from "@tanstack/react-query"

import { logoutApi } from "../api/authApi"
import { tokenStorage } from "../../../lib/tokenStorage"

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutApi,

    onSettled: () => {
      tokenStorage.clearTokens()
      queryClient.clear()
    },
  })
}
