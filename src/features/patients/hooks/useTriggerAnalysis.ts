import { useMutation, useQueryClient } from "@tanstack/react-query"

import { triggerPatientAnalysisApi } from "../api/patientApi"
import { ANALYSIS_STATUS_QUERY_KEY } from "./useAnalysisStatus"
import { MY_PATIENT_QUERY_KEY } from "./useMyPatient"

export function useTriggerAnalysis() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (patientId: string) =>
            triggerPatientAnalysisApi(patientId),

        onSuccess: async (_data, patientId) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: [...ANALYSIS_STATUS_QUERY_KEY, patientId],
                }),

                queryClient.invalidateQueries({
                    queryKey: MY_PATIENT_QUERY_KEY,
                }),
            ])
        },
    })
}