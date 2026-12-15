import { useEffect, useState } from "react"
import type { GeneResult } from "../../features/patients/types/patientTypes"
import { getPatientGenePlotApi } from "../../features/patients/api/patientApi"

interface ReportsGeneDetailModalProps {
    patientId: string
    geneResult: GeneResult | null
    onClose: () => void
}

const DetailField = ({
    label,
    value,
    mono = false,
}: {
    label: string
    value: string | number | boolean | null | undefined
    mono?: boolean
}) => {
    const displayValue =
        value === null || value === undefined || value === ""
            ? "N/A"
            : typeof value === "boolean"
                ? value
                    ? "Yes"
                    : "No"
                : String(value)

    return (
        <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
            <p className="text-[11px] font-medium text-[#617887]">{label}</p>
            <p
                className={`mt-1 wrap-break-words text-[13px] font-semibold text-[#0B2535] ${
                    mono ? "font-mono" : ""
                }`}
            >
                {displayValue}
            </p>
        </div>
    )
}

const ReportsGeneDetailModal = ({
    patientId,
    geneResult,
    onClose,
}: ReportsGeneDetailModalProps) => {
    const [plotUrl, setPlotUrl] = useState<string | null>(null)
    const [isPlotLoading, setIsPlotLoading] = useState(false)
    const [plotError, setPlotError] = useState(false)

    useEffect(() => {
        if (!geneResult) return

        let active = true
        let objectUrl: string | null = null

        const fetchPlot = async () => {
            setIsPlotLoading(true)
            setPlotError(false)
            setPlotUrl(null)

            try {
                const blob = await getPatientGenePlotApi(patientId, geneResult.gene)
                if (!active) return
                if (blob.size > 0 && blob.type.startsWith("image/")) {
                    objectUrl = URL.createObjectURL(blob)
                    setPlotUrl(objectUrl)
                } else {
                    setPlotError(true)
                }
            } catch {
                if (active) setPlotError(true)
            } finally {
                if (active) setIsPlotLoading(false)
            }
        }

        void fetchPlot()

        return () => {
            active = false
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl)
            }
        }
    }, [patientId, geneResult])

    if (!geneResult) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2535]/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gene-detail-title"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DDE7EA] bg-white p-5 sm:p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 border-b border-[#E1E9EC] pb-4">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h2
                                id="gene-detail-title"
                                className="text-[20px] font-bold text-[#0B2535]"
                            >
                                {geneResult.gene}
                            </h2>
                            {geneResult.cpic_level && (
                                <span className="rounded-md bg-[#EDF6FA] px-2.5 py-0.5 text-[11px] font-bold text-[#2867A8]">
                                    CPIC {geneResult.cpic_level}
                                </span>
                            )}
                            {geneResult.cnv_info?.label && (
                                <span className="rounded-md bg-[#EAF5F2] px-2.5 py-0.5 text-[11px] font-bold text-[#28766F]">
                                    CNV: {geneResult.cnv_info.label}
                                </span>
                            )}
                        </div>
                        <p className="mt-1 text-[12px] text-[#617887]">
                            Detailed diplotype, phenotype, and variant breakdown
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#526A79] hover:bg-[#F0F4F6] cursor-pointer"
                        aria-label="Close gene details"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M4 4L12 12M12 4L4 12"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </div>

                <div className="mt-5 space-y-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <DetailField label="Diplotype" value={geneResult.diplotype || geneResult.genotype} mono />
                        <DetailField label="Activity Score" value={geneResult.activity_score} />
                        <DetailField label="Genetic Phenotype" value={geneResult.genetic_phenotype} />
                        <DetailField label="Functional Phenotype" value={geneResult.functional_phenotype} />
                        <DetailField label="Haplotype 1" value={geneResult.haplotype1} mono />
                        <DetailField label="Haplotype 2" value={geneResult.haplotype2} mono />
                        <DetailField label="CNV Status" value={geneResult.cnv} />
                        <DetailField label="Structural Variant (SV)" value={geneResult.has_sv} />
                        <DetailField label="Engine / Status" value={`${geneResult.engine || "pypgx"} · ${geneResult.status || "complete"}`} />
                    </div>

                    {geneResult.alternative_phase && (
                        <div className="rounded-xl border border-[#DDE7EA] bg-[#F8FAFB] p-3.5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#617887]">
                                Alternative Phase
                            </p>
                            <p className="mt-1 font-mono text-[12px] text-[#0B2535]">
                                {geneResult.alternative_phase}
                            </p>
                        </div>
                    )}

                    {geneResult.variant_data && (
                        <div className="rounded-xl border border-[#DDE7EA] bg-[#F8FAFB] p-3.5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#617887]">
                                Variant Data
                            </p>
                            <p className="mt-1 wrap-break-words font-mono text-[12px] text-[#0B2535]">
                                {geneResult.variant_data}
                            </p>
                        </div>
                    )}

                    {geneResult.variants_found?.length > 0 && (
                        <div>
                            <h3 className="mb-2 text-[13px] font-bold text-[#0B2535]">
                                Variants Found ({geneResult.variants_found.length})
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {geneResult.variants_found.map((variant, idx) => (
                                    <span
                                        key={`${variant}-${idx}`}
                                        className="rounded-lg border border-[#DDE7EA] bg-[#F4F8FA] px-2.5 py-1 font-mono text-[11px] text-[#0B2535]"
                                    >
                                        {variant}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {geneResult.error && (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-[12px] text-red-700">
                            <span className="font-bold">Analysis Note: </span>
                            {geneResult.error}
                        </div>
                    )}

                    <div>
                        <h3 className="mb-2 text-[13px] font-bold text-[#0B2535]">
                            Coverage & Read Depth Plot
                        </h3>
                        {isPlotLoading ? (
                            <div className="flex h-40 items-center justify-center rounded-xl border border-[#E7EEF0] bg-[#F8FAFB]">
                                <div className="h-7 w-7 animate-spin rounded-full border-3 border-[#DCE8E8] border-t-[#2867A8]" />
                            </div>
                        ) : plotUrl ? (
                            <div className="overflow-hidden rounded-xl border border-[#DDE7EA] bg-white p-2">
                                <img
                                    src={plotUrl}
                                    alt={`${geneResult.gene} coverage plot`}
                                    className="w-full h-auto rounded-lg object-contain"
                                />
                            </div>
                        ) : plotError ? (
                            <p className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3 text-[12px] text-[#617887]">
                                Plot image is not available for this gene.
                            </p>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReportsGeneDetailModal