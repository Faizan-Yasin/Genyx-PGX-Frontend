import { useInView } from "../../hooks/useInView"
import type { DrugRecommendation } from "../../features/patients/types/patientTypes"

interface ReportsMedicationProps {
    drugRecommendations: DrugRecommendation[]
    compact?: boolean
    onViewAll?: () => void
}

const getSeverityBadge = (severity?: string) => {
    const normalized = (severity || "").toLowerCase()
    if (normalized.includes("high") || normalized.includes("critical") || normalized.includes("avoid")) {
        return "bg-[#FEECEB] text-[#B42318]"
    }
    if (normalized.includes("moderate") || normalized.includes("warning") || normalized.includes("caution")) {
        return "bg-[#FFF3E0] text-[#B76E00]"
    }
    return "bg-[#EAF5F2] text-[#28766F]"
}

const isSafeHttpsUrl = (url?: string) => {
    if (!url) return false
    try {
        const parsed = new URL(url)
        return parsed.protocol === "https:" || parsed.protocol === "http:"
    } catch {
        return false
    }
}

const ReportsMedication = ({
    drugRecommendations,
    compact = false,
    onViewAll,
}: ReportsMedicationProps) => {
    const { ref: medicationInsightsRef, isInView: medicationInsightsInView } = useInView()

    const visibleItems = compact
        ? drugRecommendations.slice(0, 5)
        : drugRecommendations

    return (
        <div
            ref={medicationInsightsRef}
            className={`rounded-2xl border border-[#DDE7EA] bg-white p-4 sm:p-6 shadow-2xs transition-all duration-1000 ease-out ${medicationInsightsInView
                    ? "opacity-100 translate-y-0 xl:translate-x-0"
                    : "opacity-0 translate-y-5 xl:translate-y-0 xl:-translate-x-5"
                }`}
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h2 className="text-[15px] sm:text-[17px] font-bold text-[#0B2535]">
                        Medication insights ({drugRecommendations.length})
                    </h2>
                    <p className="mt-0.5 text-[11px] sm:text-[12px] text-[#617887]">
                        CPIC drug-gene clinical recommendations based on your functional phenotype
                    </p>
                </div>

                {compact && drugRecommendations.length > 5 && onViewAll && (
                    <button
                        type="button"
                        onClick={onViewAll}
                        className="shrink-0 text-[12px] font-bold text-[#2867A8] hover:underline cursor-pointer"
                    >
                        View all
                    </button>
                )}
            </div>

            {visibleItems.length === 0 ? (
                <p className="mt-4 rounded-xl bg-[#F8FAFB] p-4 text-[12px] text-[#617887]">
                    No specific medication recommendations were generated for this analysis.
                </p>
            ) : (
                <div className="mt-4 sm:mt-5 divide-y divide-[#E1E9EC]">
                    {visibleItems.map((item, index) => (
                        <div
                            key={`${item.drug}-${item.gene}-${index}`}
                            className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                        >
                            <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-[#0B2535] text-[13px] sm:text-[14px]">
                                        {item.drug}
                                    </span>
                                    <span className="rounded bg-[#EDF6FA] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2867A8]">
                                        {item.gene}
                                    </span>
                                    {item.cpic_level && (
                                        <span className="rounded bg-[#F4F8FA] px-2 py-0.5 text-[10px] font-semibold text-[#526A79]">
                                            CPIC {item.cpic_level}
                                        </span>
                                    )}
                                    {item.severity && (
                                        <span className={`rounded px-2 py-0.5 text-[10px] font-bold capitalize ${getSeverityBadge(item.severity)}`}>
                                            {item.severity}
                                        </span>
                                    )}
                                </div>

                                <div className="text-[11px] sm:text-[12px] text-[#617887]">
                                    {item.category}
                                    {item.functional_phenotype ? ` · ${item.functional_phenotype}` : ""}
                                </div>

                                {!compact && item.recommendation && (
                                    <p className="pt-1 text-[12px] leading-relaxed text-[#0B2535]">
                                        {item.recommendation}
                                    </p>
                                )}
                            </div>

                            {isSafeHttpsUrl(item.url) && (
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex shrink-0 items-center gap-1.5 text-[12px] font-bold text-[#2867A8] hover:underline"
                                >
                                    <span>View evidence</span>
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                                    >
                                        <path
                                            d="M3 8H13M9 4L13 8L9 12"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ReportsMedication