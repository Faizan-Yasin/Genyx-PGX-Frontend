import { useState } from "react"
import Sidebar from "../../components/Sidebar"
import { useSidebar } from "../../hooks/useSidebar"
import { useInView } from "../../hooks/useInView"
import { useMyPatient } from "../../features/patients/hooks/useMyPatient"
import { usePatientResults } from "../../features/patients/hooks/usePatientResults"
import type { GeneResult } from "../../features/patients/types/patientTypes"

import ReportsHeader from "./ReportsHeader"
import ReportsIntro from "./ReportsIntro"
import ReportsStats from "./ReportsStats"
import ReportsEmptyState from "./ReportsEmptyState"
import ReportsTable from "./ReportsTable"
import ReportsMedication from "./ReportsMedication"
import ReportsConversation from "./ReportsConversation"
import ReportsPhenoconversion from "./ReportsPhenoconversion"
import ReportsEvidence from "./ReportsEvidence"
import ReportsGeneDetailModal from "./ReportsGeneDetailModal"

const Reports = () => {
    const { isSidebarOpen, setIsSidebarOpen } = useSidebar()
    const [activeTab, setActiveTab] = useState<"findings" | "insights" | "evidence">("findings")
    const [selectedGene, setSelectedGene] = useState<GeneResult | null>(null)

    const {
        data: patient,
        isLoading: isPatientLoading,
        isError: isPatientError,
    } = useMyPatient()

    const {
        data: results,
        isLoading: isResultsLoading,
        isFetching: isResultsFetching,
        isError: isResultsError,
        refetch: refetchResults,
    } = usePatientResults(patient?.id)

    const { ref: tabsRef, isInView: tabsInView } = useInView()
    const { ref: disclaimerRef, isInView: disclaimerInView } = useInView()

    const geneResults = results?.gene_results ?? []
    const drugRecommendations = results?.drug_recommendations ?? []
    const phenoconversions = results?.phenoconversion ?? []

    const totalGenes = geneResults.length
    const actionableCount = geneResults.filter(
        (g) => g.has_phenotype && !g.indeterminate && !g.error
    ).length
    const needsReviewCount = totalGenes - actionableCount

    const patientInitials = patient?.name
        ? patient.name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0).toUpperCase())
            .join("")
        : "GX"

    const isLoading = isPatientLoading || isResultsLoading
    const analysisStatusNormalized = patient?.analysis_status?.toLowerCase() ?? ""
    const isAnalysisRunning =
        analysisStatusNormalized === "processing" ||
        analysisStatusNormalized === "running" ||
        analysisStatusNormalized === "queued"

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F4F8FA]">
            <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            <div className="flex flex-1 flex-col h-full min-w-0">
                <ReportsHeader
                    setIsSidebarOpen={setIsSidebarOpen}
                    patientName={patient?.name}
                    patientInitials={patientInitials}
                />

                <main className="flex-1 overflow-y-auto p-3.5 sm:p-6">
                    <div className="mx-auto w-full max-w-300 min-w-0 space-y-5 sm:space-y-6">
                        <ReportsIntro
                            patientId={patient?.id}
                            patientName={patient?.name}
                            accessionNumber={patient?.accession_number}
                            assembly={results?.assembly || patient?.assembly}
                            engine={results?.engine}
                            pypgxVersion={results?.pypgx_version}
                            riskLevel={patient?.risk_level}
                            hasResults={Boolean(results && geneResults.length > 0)}
                        />

                        {isLoading ? (
                            <div
                                className="flex flex-col items-center justify-center gap-3 py-16"
                                role="status"
                                aria-label="Loading report"
                            >
                                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#DCE8E8] border-t-[#246D69]" />
                            </div>
                        ) : isPatientError || isResultsError || !results ? (
                            <ReportsEmptyState
                                isAnalysisRunning={isAnalysisRunning}
                                isFetching={isResultsFetching}
                                onRefresh={() => void refetchResults()}
                            />
                        ) : (
                            <>
                                <ReportsStats
                                    totalGenes={totalGenes}
                                    actionableCount={actionableCount}
                                    needsReviewCount={needsReviewCount}
                                />

                                <div
                                    ref={tabsRef}
                                    className={`w-full min-w-0 border-b border-[#E1E9EC] transition-all duration-1000 ease-out ${
                                        tabsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                                    }`}
                                >
                                    <nav className="-mb-px flex gap-6 sm:gap-8 overflow-x-auto">
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab("findings")}
                                            className={`pb-3 text-[13px] sm:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                                activeTab === "findings"
                                                    ? "border-b-2 border-[#2867A8] text-[#2867A8]"
                                                    : "text-[#526A79] hover:text-[#0B2535]"
                                            }`}
                                        >
                                            Gene findings ({geneResults.length})
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab("insights")}
                                            className={`pb-3 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                                activeTab === "insights"
                                                    ? "border-b-2 border-[#2867A8] text-[#2867A8]"
                                                    : "text-[#526A79] hover:text-[#0B2535]"
                                            }`}
                                        >
                                            Medication insights ({drugRecommendations.length})
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab("evidence")}
                                            className={`pb-3 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                                activeTab === "evidence"
                                                    ? "border-b-2 border-[#2867A8] text-[#2867A8]"
                                                    : "text-[#526A79] hover:text-[#0B2535]"
                                            }`}
                                        >
                                            Evidence & methods
                                        </button>
                                    </nav>
                                </div>

                                {activeTab === "findings" && (
                                    <>
                                        <ReportsTable
                                            geneResults={geneResults}
                                            onSelectGene={setSelectedGene}
                                        />

                                        <div className="grid gap-5 sm:gap-6 grid-cols-1 xl:grid-cols-[1fr_320px] items-start">
                                            <ReportsMedication
                                                drugRecommendations={drugRecommendations}
                                                compact
                                                onViewAll={() => setActiveTab("insights")}
                                            />
                                            <ReportsConversation />
                                        </div>
                                    </>
                                )}

                                {activeTab === "insights" && (
                                    <div className="space-y-5 sm:space-y-6">
                                        <ReportsMedication drugRecommendations={drugRecommendations} />
                                        <ReportsPhenoconversion phenoconversions={phenoconversions} />
                                    </div>
                                )}

                                {activeTab === "evidence" && (
                                    <ReportsEvidence
                                        results={results}
                                        patientAssembly={patient?.assembly}
                                    />
                                )}

                                <div
                                    ref={disclaimerRef}
                                    className={`space-y-1 ml-2 text-[11px] text-[#617887] transition-all duration-1000 ease-out ${
                                        disclaimerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                                    }`}
                                >
                                    <p>
                                        Coverage limitations are shown for each gene. Missing data does not imply normal function.
                                    </p>
                                    <p>
                                        Reference: CPIC guideline publications · View evidence and methods for interpretation details.
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </main>
            </div>

            {patient?.id && (
                <ReportsGeneDetailModal
                    patientId={patient.id}
                    geneResult={selectedGene}
                    onClose={() => setSelectedGene(null)}
                />
            )}
        </div>
    )
}

export default Reports