import { useQuery } from "@tanstack/react-query"

import { getAnalysisStatusApi } from "../api/patientApi"

export const ANALYSIS_STATUS_QUERY_KEY = [
  "patients",
  "analysis-status",
] as const

export function useAnalysisStatus(patientId: string | undefined) {
  return useQuery({
    queryKey: [...ANALYSIS_STATUS_QUERY_KEY, patientId],

    queryFn: () => getAnalysisStatusApi(patientId!),

    enabled: Boolean(patientId),

    staleTime: 0,

    refetchInterval: (query) => {
      const status = query.state.data?.status?.toLowerCase()

      if (
        status === "complete" ||
        status === "completed" ||
        status === "failed" ||
        status === "error"
      ) {
        return false
      }

      return 5000
    },

    retry: false,
  })
}