import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router"

import { logoutApi } from "../api/authApi"
import { tokenStorage } from "../../../lib/tokenStorage"

export function useLogout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: logoutApi,

    onSettled: async () => {
      tokenStorage.clearTokens()
      await queryClient.cancelQueries()
      queryClient.clear()
      navigate("/login", { replace: true })
    },
  })
}
