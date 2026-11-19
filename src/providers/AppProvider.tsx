import { useState, type PropsWithChildren } from "react"
import { BrowserRouter } from "react-router"
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query"

import { AuthProvider } from "../features/auth/context/AuthContext"

export default function AppProviders({
  children,
}: PropsWithChildren) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            gcTime: 5 * 60 * 1000,
            retry: 1,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          {children}
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}