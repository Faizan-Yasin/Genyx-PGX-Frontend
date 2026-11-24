import { useMutation, useQueryClient } from "@tanstack/react-query"

import { uploadPatientVcfApi } from "../api/patientApi"
import { MY_PATIENT_QUERY_KEY } from "./useMyPatient"

interface UploadVcfVariables {
    patientId: string
    file: File
}

export function useUploadVcf() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ patientId, file }: UploadVcfVariables) =>
            uploadPatientVcfApi(patientId, file),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: MY_PATIENT_QUERY_KEY,
            })
        },
    })
}
