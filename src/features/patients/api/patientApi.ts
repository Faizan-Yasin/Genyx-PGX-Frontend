import { apiClient } from "../../../lib/apiClient"

import type {
    PatientResponse,
    AnalysisStatusResponse,
    PatientResultsResponse,
    TriggerAnalysisResponse,
} from "../types/patientTypes"

export async function getMyPatientApi(): Promise<PatientResponse> {
  const response = await apiClient.get<PatientResponse>(
    "/api/patients/me"
  )

  return response.data
}

export async function getAnalysisStatusApi(
  patientId: string
): Promise<AnalysisStatusResponse> {
  const response = await apiClient.get<AnalysisStatusResponse>(
    `/api/patients/${encodeURIComponent(patientId)}/analysis/status`
  )

  return response.data
}

export async function getPatientResultsApi(
    patientId: string
): Promise<PatientResultsResponse> {
    const response = await apiClient.get<PatientResultsResponse>(
        `/api/patients/${encodeURIComponent(patientId)}/results`
    )

    return response.data
}

export const triggerPatientAnalysisApi = async (
  patientId: string
): Promise<TriggerAnalysisResponse> => {
  const response = await apiClient.post<TriggerAnalysisResponse>(
    `/api/patients/${encodeURIComponent(patientId)}/analysis`
  )

  return response.data
}

export const updatePatientAssemblyApi = async (
    patientId: string,
    assembly: "GRCh37" | "GRCh38"
) => {
    const response = await apiClient.put(
        `/api/patients/${encodeURIComponent(patientId)}/assembly`,
        { assembly }
    )

    return response.data
}

export const uploadPatientVcfApi = async (
    patientId: string,
    file: File
) => {
    const formData = new FormData()

    formData.append("file", file)

    const response = await apiClient.post(
        `/api/patients/${encodeURIComponent(patientId)}/vcf`,
        formData
    )

    return response.data
}