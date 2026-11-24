import { useMutation, useQueryClient } from "@tanstack/react-query"

import { triggerPatientAnalysisApi } from "../api/patientApi"
import { ANALYSIS_STATUS_QUERY_KEY } from "./useAnalysisStatus"

export function useTriggerAnalysis() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (patientId: string) =>
      triggerPatientAnalysisApi(patientId),

    onSuccess: (_data, patientId) => {
      queryClient.invalidateQueries({
        queryKey: [...ANALYSIS_STATUS_QUERY_KEY, patientId],
      })

      queryClient.invalidateQueries({
        queryKey: ["patients", "me"],
      })
    },
  })
}
