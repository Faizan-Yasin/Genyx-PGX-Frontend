import { useQuery } from "@tanstack/react-query"

import { getMyPatientApi } from "../api/patientApi"

export const MY_PATIENT_QUERY_KEY = ["patients", "me"] as const

export function useMyPatient() {
  return useQuery({
    queryKey: MY_PATIENT_QUERY_KEY,
    queryFn: getMyPatientApi,
    staleTime: 5 * 60 * 1000,
    retry: false,
  })
}
