import { useMutation, useQueryClient } from "@tanstack/react-query"

import { updatePatientAssemblyApi } from "../api/patientApi"
import { MY_PATIENT_QUERY_KEY } from "./useMyPatient"

interface UpdatePatientAssemblyVariables {
    patientId: string
    assembly: "GRCh37" | "GRCh38"
}

export function useUpdatePatientAssembly() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            patientId,
            assembly,
        }: UpdatePatientAssemblyVariables) => {
            return updatePatientAssemblyApi(patientId, assembly)
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: MY_PATIENT_QUERY_KEY,
            })
        },
    })
}