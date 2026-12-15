import type { PhenoconversionResult } from "../../features/patients/types/patientTypes"

interface ReportsPhenoconversionProps {
    phenoconversions: PhenoconversionResult[]
}

const formatUnknownValue = (val: unknown): string => {
    if (val === null || val === undefined || val === "") return "N/A"
    if (typeof val === "object") return JSON.stringify(val)
    return String(val)
}

const ReportsPhenoconversion = ({
    phenoconversions,
}: ReportsPhenoconversionProps) => {
    if (phenoconversions.length === 0) return null

    return (
        <div className="rounded-2xl border border-[#DDE7EA] bg-white p-4 sm:p-6 shadow-2xs">
            <h2 className="text-[15px] sm:text-[17px] font-bold text-[#0B2535]">
                Phenoconversion Analysis ({phenoconversions.length})
            </h2>
            <p className="mt-0.5 text-[11px] sm:text-[12px] text-[#617887]">
                Drug-drug-gene interactions affecting functional enzyme activity
            </p>

            <div className="mt-4 divide-y divide-[#E1E9EC]">
                {phenoconversions.map((pc, idx) => (
                    <div key={`${pc.gene}-${idx}`} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-[13px] text-[#0B2535]">
                                {pc.gene}
                            </span>
                            <span className="inline-flex flex-wrap items-center gap-1.5 text-[12px] text-[#526A79]">
                                <span>{pc.genetic_phenotype}</span>
                                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0 text-[#82919A]">
                                    <path
                                        d="M3 8H13M9 4L13 8L9 12"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <strong className="text-[#0B2535]">{pc.functional_phenotype}</strong>
                            </span>
                            {pc.shifted && (
                                <span className="rounded bg-[#FFF3E0] px-2 py-0.5 text-[10px] font-bold text-[#B76E00]">
                                    Phenotype Shifted
                                </span>
                            )}
                        </div>
                        {pc.explanation && (
                            <p className="text-[12px] text-[#617887]">{pc.explanation}</p>
                        )}
                        {pc.perpetrators?.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                <span className="text-[11px] font-semibold text-[#526A79]">
                                    Perpetrators:
                                </span>
                                {pc.perpetrators.map((prep, pIdx) => (
                                    <span
                                        key={pIdx}
                                        className="rounded-md border border-[#DDE7EA] bg-[#F8FAFB] px-2 py-0.5 text-[11px] text-[#0B2535]"
                                    >
                                        {typeof prep.drug === "string"
                                            ? `${prep.drug}${typeof prep.strength === "string" ? ` (${prep.strength})` : ""}`
                                            : formatUnknownValue(prep)}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ReportsPhenoconversion