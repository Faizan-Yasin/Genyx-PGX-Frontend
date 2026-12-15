import { useMemo, useState } from "react"
import { useInView } from "../../hooks/useInView"
import type { GeneResult } from "../../features/patients/types/patientTypes"

interface ReportsTableProps {
    geneResults: GeneResult[]
    onSelectGene?: (gene: GeneResult) => void
}

const getPhenotypeBadgeStyle = (gene: GeneResult) => {
    if (gene.indeterminate || !gene.has_phenotype || gene.error) {
        return {
            bg: "bg-[#F1F4F6]",
            text: "text-[#617887]",
            label: gene.functional_phenotype || gene.genetic_phenotype || "Indeterminate",
        }
    }

    const pheno = (gene.functional_phenotype || gene.genetic_phenotype || "").toLowerCase()

    if (
        pheno.includes("poor") ||
        pheno.includes("ultrarapid") ||
        pheno.includes("ultra-rapid") ||
        pheno.includes("high risk") ||
        pheno.includes("positive")
    ) {
        return {
            bg: "bg-[#FEECEB]",
            text: "text-[#B42318]",
            label: gene.functional_phenotype || gene.genetic_phenotype,
        }
    }

    if (
        pheno.includes("intermediate") ||
        pheno.includes("decreased") ||
        pheno.includes("rapid") ||
        pheno.includes("increased")
    ) {
        return {
            bg: "bg-[#FFF3E0]",
            text: "text-[#B76E00]",
            label: gene.functional_phenotype || gene.genetic_phenotype,
        }
    }

    return {
        bg: "bg-[#E8F5E9]",
        text: "text-[#2E7D32]",
        label: gene.functional_phenotype || gene.genetic_phenotype || "Normal",
    }
}

const ReportsTable = ({ geneResults, onSelectGene }: ReportsTableProps) => {
    const { ref: geneFindingsRef, isInView: geneFindingsInView } = useInView()
    const [searchQuery, setSearchQuery] = useState("")
    const [filterStatus, setFilterStatus] = useState<"all" | "actionable" | "indeterminate">("all")

    const filteredGenes = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()

        return geneResults.filter((row) => {
            const matchesSearch =
                !query ||
                row.gene.toLowerCase().includes(query) ||
                (row.diplotype || row.genotype || "").toLowerCase().includes(query) ||
                (row.functional_phenotype || row.genetic_phenotype || "").toLowerCase().includes(query)

            if (!matchesSearch) return false

            if (filterStatus === "actionable") {
                return row.has_phenotype && !row.indeterminate && !row.error
            }
            if (filterStatus === "indeterminate") {
                return row.indeterminate || !row.has_phenotype || Boolean(row.error)
            }
            return true
        })
    }, [geneResults, searchQuery, filterStatus])

    return (
        <div
            ref={geneFindingsRef}
            className={`w-full min-w-0 rounded-2xl border border-[#DDE7EA] bg-white shadow-2xs overflow-hidden transition-all duration-1000 ease-out ${geneFindingsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
        >
            <div className="flex flex-col gap-3 border-b border-[#E1E9EC] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="relative w-full sm:max-w-xs">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search"
                        className="h-9.5 w-full rounded-xl border border-[#DDE7EA] bg-[#F8FAFB] px-3.5 text-[12px] text-[#0B2535] outline-none placeholder:text-[#82919A] focus:border-[#2867A8] focus:bg-white"
                    />
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    {(["all", "actionable", "indeterminate"] as const).map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => setFilterStatus(status)}
                            className={`rounded-lg px-3 py-1.5 capitalize transition-colors cursor-pointer ${filterStatus === status
                                    ? "bg-[#2867A8] text-white"
                                    : "bg-[#F4F8FA] text-[#526A79] hover:bg-[#E7EEF1]"
                                }`}
                        >
                            {status === "all" ? `All (${geneResults.length})` : status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="hidden md:grid md:grid-cols-6 bg-[#F4F8FA] px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-[#617887]">
                <div>GENE</div>
                <div>DIPLOTYPE</div>
                <div>PHENOTYPE</div>
                <div>ACTIVITY / CNV</div>
                <div>STATUS</div>
                <div className="text-right"><span className="sr-only">Action</span></div>
            </div>

            {filteredGenes.length === 0 ? (
                <div className="p-8 text-center text-[13px] text-[#617887]">
                    No gene findings match your current filter.
                </div>
            ) : (
                <div className="divide-y divide-[#E1E9EC]">
                    {filteredGenes.map((row) => {
                        const badge = getPhenotypeBadgeStyle(row)
                        const diplotypeText = row.diplotype || row.genotype || "Not determined"
                        const dataStatus = row.error
                            ? "Review needed"
                            : row.indeterminate
                                ? "Indeterminate"
                                : row.status || "Complete"

                        return (
                            <div
                                key={row.gene}
                                onClick={() => onSelectGene?.(row)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault()
                                        onSelectGene?.(row)
                                    }
                                }}
                                className="flex flex-col gap-2 p-4 md:grid md:grid-cols-6 md:items-center md:gap-4 md:px-5 md:py-4 hover:bg-[#F9FCFD] transition-colors cursor-pointer"
                            >
                                <div className="flex items-center justify-between md:block">
                                    <span className="text-[10px] font-bold uppercase text-[#617887] md:hidden">GENE</span>
                                    <div>
                                        <span className="font-bold text-[#0B2535] text-[13px] sm:text-[14px]">
                                            {row.gene}
                                        </span>
                                        {row.cpic_level && (
                                            <span className="ml-2 rounded bg-[#EDF6FA] px-1.5 py-0.5 text-[10px] font-bold text-[#2867A8]">
                                                {row.cpic_level}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between md:block">
                                    <span className="text-[10px] font-bold uppercase text-[#617887] md:hidden">DIPLOTYPE</span>
                                    <span className="text-[#526A79] font-mono text-[12px]">{diplotypeText}</span>
                                </div>

                                <div className="flex items-center justify-between md:block">
                                    <span className="text-[10px] font-bold uppercase text-[#617887] md:hidden">PHENOTYPE</span>
                                    <span className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-bold ${badge.bg} ${badge.text}`}>
                                        {badge.label}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between md:block">
                                    <span className="text-[10px] font-bold uppercase text-[#617887] md:hidden">ACTIVITY / CNV</span>
                                    <span className="text-[#526A79] text-[12px]">
                                        {[
                                            row.activity_score !== undefined && row.activity_score !== null
                                                ? `AS: ${row.activity_score}`
                                                : null,
                                            row.cnv_info?.label || null,
                                        ]
                                            .filter(Boolean)
                                            .join(" · ") || "—"}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between md:block">
                                    <span className="text-[10px] font-bold uppercase text-[#617887] md:hidden">STATUS</span>
                                    <span className="text-[#526A79] text-[12px] capitalize">{dataStatus}</span>
                                </div>

                                <div className="hidden md:flex justify-end">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#9CB9C9]">
                                        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default ReportsTable