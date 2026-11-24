import { useQuery } from "@tanstack/react-query"

import { getPatientResultsApi } from "../api/patientApi"

export const PATIENT_RESULTS_QUERY_KEY = ["patients", "results"] as const

export function usePatientResults(patientId: string | undefined) {
    return useQuery({
        queryKey: [...PATIENT_RESULTS_QUERY_KEY, patientId],

        queryFn: () => getPatientResultsApi(patientId!),

        enabled: Boolean(patientId),

        staleTime: 30 * 1000,

        retry: false,
    })
}
