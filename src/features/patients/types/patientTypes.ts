export interface PatientResponse {
  id: string
  name: string
  dob: string
  mrn: string
  sex: string
  created_at: string

  vcf_status: string
  analysis_status: string

  medications: string[]

  accession_number: string
  risk_level: string
  assembly: string
  pipeline_mode: string

  gene_jobs: Record<string, string>

  antares_patient_id: string
  user_id: string
}

export interface AnalysisStatusResponse {
  status: string
  message: string
  gene_jobs: Record<string, string>
  engine: string
}
 
export interface GeneResult {
    gene: string
    diplotype: string
    genotype: string
    activity_score: number
    genetic_phenotype: string
    functional_phenotype: string
    cpic_level: string
    variants_found: string[]
    cnv: string
    cnv_info: {
        label: string
        color: string
    }
    haplotype1: string
    haplotype2: string
    alternative_phase: string
    variant_data: string
    has_sv: boolean
    has_phenotype: boolean
    engine: string
    status: string
    indeterminate: boolean
    error: string
}

export interface DrugRecommendation {
    drug: string
    gene: string
    genetic_phenotype: string
    functional_phenotype: string
    cpic_level: string
    recommendation: string
    severity: string
    url: string
    category: string
}

export interface PhenoconversionResult {
    gene: string
    genetic_phenotype: string
    functional_phenotype: string
    perpetrators: Record<string, unknown>[]
    explanation: string
    shifted: boolean
}

export interface PatientResultsResponse {
    patient_id: string
    gene_results: GeneResult[]
    hla_results: Record<string, unknown>
    phenoconversion: PhenoconversionResult[]
    drug_recommendations: DrugRecommendation[]
    variants: Record<string, unknown>[]
    engine: string
    pypgx_version: string
    cnv_summary: Record<string, unknown>[]
    assembly: string
}

export interface TriggerAnalysisResponse {
  status: string
  message: string
  gene_jobs: Record<string, string>
  engine: string
}
