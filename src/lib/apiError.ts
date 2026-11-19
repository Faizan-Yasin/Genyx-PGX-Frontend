import axios from "axios"

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return "An unexpected error occurred. Please try again."
  }

  if (!error.response) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Please try again."
    }

    return "Unable to connect to the server. Please check your internet connection."
  }

  const status = error.response.status

  switch (status) {
    case 400:
      return "Invalid request. Please check your information."

    case 401:
      return "Invalid email or password."

    case 403:
      return "You do not have permission to access Genyx PGx."

    case 404:
      return "The requested service was not found."

    case 408:
      return "The request timed out. Please try again."

    case 409:
      return "A conflict occurred. Please try again."

    case 422:
      return "Please check the information you entered."

    case 429:
      return "Too many attempts. Please try again later."

    case 500:
    case 502:
    case 503:
    case 504:
      return "Something went wrong on our server. Please try again later or contact your administrator."

    default:
      return "Unable to sign in. Please try again."
  }
}