import { Navigate, Outlet } from "react-router"

import { useAuth } from "../features/auth/context/AuthContext"

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-[#F4F8F8]"
        role="status"
        aria-label="Checking authentication"
      >
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE8E8] border-t-[#246D69]" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return <Outlet />
}