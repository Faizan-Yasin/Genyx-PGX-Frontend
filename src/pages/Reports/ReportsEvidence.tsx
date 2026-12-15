import type { PatientResultsResponse } from "../../features/patients/types/patientTypes"
import { useInView } from "../../hooks/useInView"
import ReportsInfo from "./ReportsInfo"

interface ReportsEvidenceProps {
    results: PatientResultsResponse
    patientAssembly?: string
}

const formatUnknownValue = (val: unknown): string => {
    if (val === null || val === undefined || val === "") return "N/A"
    if (typeof val === "object") return JSON.stringify(val)
    return String(val)
}

const ReportsEvidence = ({
    results,
    patientAssembly,
}: ReportsEvidenceProps) => {
    const { ref: summaryRef, isInView: summaryInView } = useInView()
    const { ref: hlaRef, isInView: hlaInView } = useInView()
    const { ref: cnvRef, isInView: cnvInView } = useInView()
    const { ref: variantsRef, isInView: variantsInView } = useInView()

    return (
        <div className="space-y-5">
            <ReportsInfo />

            <div
                ref={summaryRef}
                className={`rounded-2xl border border-[#DDE7EA] bg-white p-5 sm:p-6 shadow-2xs transition-all duration-1000 ease-out ${
                    summaryInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
            >
                <h2 className="text-[16px] font-bold text-[#0B2535]">
                    Pipeline & Technical Summary
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                        <p className="text-[11px] text-[#617887]">Analysis Engine</p>
                        <p className="mt-1 text-[13px] font-bold text-[#0B2535]">
                            {results.engine || "PyPGx"}
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                        <p className="text-[11px] text-[#617887]">PyPGx Version</p>
                        <p className="mt-1 text-[13px] font-bold text-[#0B2535]">
                            {results.pypgx_version || "N/A"}
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                        <p className="text-[11px] text-[#617887]">Genome Assembly</p>
                        <p className="mt-1 text-[13px] font-bold text-[#0B2535]">
                            {results.assembly || patientAssembly || "N/A"}
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                        <p className="text-[11px] text-[#617887]">Total Variants Parsed</p>
                        <p className="mt-1 text-[13px] font-bold text-[#0B2535]">
                            {results.variants?.length ?? 0}
                        </p>
                    </div>
                </div>
            </div>

            {results.hla_results && Object.keys(results.hla_results).length > 0 && (
                <div
                    ref={hlaRef}
                    className={`rounded-2xl border border-[#DDE7EA] bg-white p-5 sm:p-6 shadow-2xs transition-all duration-1000 ease-out ${
                        hlaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                >
                    <h2 className="text-[16px] font-bold text-[#0B2535]">
                        HLA Results
                    </h2>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {Object.entries(results.hla_results).map(([hlaKey, hlaVal]) => {
                            if (Array.isArray(hlaVal) && hlaVal.length === 0) {
                                return null
                            }

                            if (hlaVal && typeof hlaVal === "object" && !Array.isArray(hlaVal)) {
                                const data = hlaVal as {
                                    alleles?: string[]
                                    diplotype?: string
                                    genetic_phenotype?: string
                                    phenotype?: string
                                    risk_alleles_present?: string[]
                                }

                                const phenotypeText = data.genetic_phenotype || data.phenotype
                                const hasRisk = (data.risk_alleles_present?.length ?? 0) > 0

                                return (
                                    <div
                                        key={hlaKey}
                                        className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-4 space-y-2.5"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-[14px] font-bold text-[#0B2535]">
                                                {hlaKey}
                                            </span>
                                            {phenotypeText && (
                                                <span
                                                    className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold ${
                                                        hasRisk
                                                            ? "bg-[#FEECEB] text-[#B42318]"
                                                            : "bg-[#E8F5E9] text-[#2E7D32]"
                                                    }`}
                                                >
                                                    {phenotypeText.replace(/_/g, " ")}
                                                </span>
                                            )}
                                        </div>

                                        {data.diplotype && (
                                            <div className="text-[12px] text-[#526A79]">
                                                Diplotype:{" "}
                                                <span className="font-mono font-bold text-[#0B2535]">
                                                    {data.diplotype}
                                                </span>
                                            </div>
                                        )}

                                        {data.alleles && data.alleles.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <span className="text-[11px] text-[#617887]">Alleles:</span>
                                                {data.alleles.map((allele, idx) => (
                                                    <span
                                                        key={`${allele}-${idx}`}
                                                        className="rounded-md border border-[#DDE7EA] bg-white px-2 py-0.5 font-mono text-[11px] text-[#0B2535]"
                                                    >
                                                        {allele}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {hasRisk && (
                                            <div className="text-[11px] font-semibold text-[#B42318]">
                                                Risk alleles: {data.risk_alleles_present!.join(", ")}
                                            </div>
                                        )}
                                    </div>
                                )
                            }

                            return (
                                <div
                                    key={hlaKey}
                                    className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-4"
                                >
                                    <p className="text-[11px] font-medium text-[#617887]">
                                        {hlaKey.replace(/_/g, " ")}
                                    </p>
                                    <p className="mt-1 wrap-break-words font-mono text-[12px] font-bold text-[#0B2535]">
                                        {formatUnknownValue(hlaVal)}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}

            {results.cnv_summary?.length > 0 && (
                <div
                    ref={cnvRef}
                    className={`rounded-2xl border border-[#DDE7EA] bg-white p-5 sm:p-6 shadow-2xs transition-all duration-1000 ease-out ${
                        cnvInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                >
                    <h2 className="text-[16px] font-bold text-[#0B2535]">
                        CNV Summary ({results.cnv_summary.length})
                    </h2>
                    <div className="mt-4 space-y-2.5">
                        {results.cnv_summary.map((item, idx) => (
                            <div
                                key={idx}
                                className="grid grid-cols-1 gap-2 rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3 sm:grid-cols-3"
                            >
                                {Object.entries(item).map(([k, v]) => (
                                    <div key={k}>
                                        <span className="text-[10px] font-bold uppercase text-[#617887]">{k}: </span>
                                        <span className="text-[12px] font-semibold text-[#0B2535]">
                                            {formatUnknownValue(v)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {results.variants?.length > 0 && (
                <div
                    ref={variantsRef}
                    className={`rounded-2xl border border-[#DDE7EA] bg-white p-5 sm:p-6 shadow-2xs transition-all duration-1000 ease-out ${
                        variantsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                >
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="text-[16px] font-bold text-[#0B2535]">
                            Detected Variants ({results.variants.length})
                        </h2>
                        {results.variants.length > 50 && (
                            <span className="text-[11px] text-[#617887]">
                                Showing first 50 variants
                            </span>
                        )}
                    </div>

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-[12px]">
                            <thead className="border-b border-[#E1E9EC] bg-[#F4F8FA] text-[10px] uppercase text-[#617887]">
                                <tr>
                                    {Object.keys(results.variants[0]).map((col) => (
                                        <th key={col} className="px-3 py-2.5 font-bold whitespace-nowrap">
                                            {col}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E1E9EC]">
                                {results.variants.slice(0, 50).map((variant, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-[#F9FCFD]">
                                        {Object.keys(results.variants[0]).map((col) => (
                                            <td key={col} className="px-3 py-2.5 font-mono text-[#0B2535] whitespace-nowrap">
                                                {formatUnknownValue(variant[col])}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ReportsEvidence