import { useMutation, useQueryClient } from "@tanstack/react-query"

import { logoutApi } from "../api/authApi"

export function useLogout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: logoutApi,

    onSettled: () => {
      queryClient.clear()
    },
  })
}