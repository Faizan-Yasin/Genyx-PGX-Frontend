import axios from "axios"
import { tokenStorage } from "./tokenStorage"

const baseURL = import.meta.env.VITE_API_BASE_URL

if (!baseURL) {
  throw new Error(
    "VITE_API_BASE_URL is missing. Check your environment variables."
  )
}

export const apiClient = axios.create({
  baseURL,
  timeout: 30_000,
  headers: {
    Accept: "application/json",
  },
})

apiClient.interceptors.request.use(
  (config) => {
    const accessToken = tokenStorage.getAccessToken()

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clearTokens()
    }

    return Promise.reject(error)
  }
)