
import { useEffect } from "react"
import { Link, useNavigate } from "react-router"

import Sidebar from "../../components/Sidebar"
import { useSidebar } from "../../hooks/useSidebar"

import ProcessingHeader from "./ProcessingHeader"

import { useMyPatient } from "../../features/patients/hooks/useMyPatient"
import { useAnalysisStatus } from "../../features/patients/hooks/useAnalysisStatus"

import ProcessingIntro from "./ProcessingIntro"

const ProcessingPage = () => {
    const navigate = useNavigate()

    const { isSidebarOpen, setIsSidebarOpen } = useSidebar()

    // Get logged-in patient information
    const {
        data: patient,
        isLoading: isPatientLoading,
        isError: isPatientError,
        refetch: refetchPatient,
    } = useMyPatient()

    // Get real-time analysis status
    const {
        data: analysisStatus,
        isLoading: isStatusLoading,
        isError: isStatusError,
        refetch: refetchStatus,
        isFetching,
    } = useAnalysisStatus(patient?.id)

    // Normalize backend status
    const status = analysisStatus?.status?.toLowerCase() ?? ""

    const isCompleted = status === "complete" || status === "completed"
    const isFailed = status === "failed" || status === "error"

    const isLoading = isPatientLoading || isStatusLoading

    // Navigate to Reports when analysis is completed
    useEffect(() => {
        if (isCompleted) {
            navigate("/reports", { replace: true })
        }
    }, [isCompleted, navigate])

    // Format overall status
    const formatStatus = (value: string) => {
        if (!value) return "Waiting for status"

        return value
            .replace(/[_-]/g, " ")
            .replace(/\b\w/g, (character) => character.toUpperCase())
    }

    // Format gene status
    const formatGeneStatus = (value: string) => {
        return value
            .replace(/[_-]/g, " ")
            .replace(/\b\w/g, (character) => character.toUpperCase())
    }

    // Dynamic gene jobs from backend
    const geneJobs = Object.entries(analysisStatus?.gene_jobs ?? {})

    // Retry failed requests
    const handleRetry = () => {
        if (isPatientError) {
            void refetchPatient()
            return
        }

        void refetchStatus()
    }

    // Patient initials for avatar
    const patientInitials = patient?.name
        ? patient.name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0).toUpperCase())
            .join("")
        : "GX"

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F4F8FA]">

            {/* Sidebar */}
            <Sidebar
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
            />

            {/* Main Content */}
            <div className="flex h-full min-w-0 flex-1 flex-col">

                {/* Top Header */}
                <ProcessingHeader
                    setIsSidebarOpen={setIsSidebarOpen}
                />

                {/* Scrollable Main Area */}
                <main className="flex-1 overflow-y-auto p-3.5 sm:p-6">

                    <div className="mx-auto max-w-300">

                        {/* Processing Intro */}
                        <div className="mb-8">
                            <ProcessingIntro
                                status={status}
                                isFailed={isFailed}
                            />
                        </div>

                        {/* Main Processing Card */}
                        <section className="mx-auto max-w-3xl rounded-2xl border-[#DFE8EC] bg-white p-5 shadow-sm sm:p-8 lg:p-10">

                            {/* Card Label */}
                            <div className="flex justify-center">
                                <span className="rounded-md bg-[#F0F7F9] px-3 py-1.5 text-[9px] font-bold tracking-wide text-[#617887]">
                                    LIVE ANALYSIS
                                </span>
                            </div>

                            {/* Processing Indicator */}
                            <div className="mt-7 flex flex-col items-center text-center">

                                <div className="relative flex h-24 w-24 items-center justify-center">

                                    {/* Circular Ring */}
                                    <div
                                        className={`absolute inset-0 rounded-full border-[6px] ${isFailed
                                                ? "border-red-100"
                                                : "border-[#EAF2F3]"
                                            }`}
                                    />

                                    {!isFailed && !isPatientError && (
                                        <div className="absolute inset-0 animate-spin rounded-full border-[6px] border-transparent border-t-[#368F85] border-r-[#368F85]" />
                                    )}

                                    {/* DNA Icon */}
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className={`h-8 w-8 ${isFailed || isPatientError
                                                ? "text-red-500"
                                                : "text-[#2867A8]"
                                            }`}
                                    >
                                        <path
                                            d="M7 3C7 8 17 8 17 13C17 18 7 18 7 23"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M17 3C17 8 7 8 7 13C7 18 17 18 17 23"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M9 6H15M8 11H16M8 15H16M9 20H15"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                </div>

                                {/* Dynamic Heading */}
                                <h2 className="mt-5 text-xl font-bold text-[#0B2535] sm:text-2xl">
                                    {isPatientError
                                        ? "Unable to load patient"
                                        : isLoading
                                            ? "Preparing your analysis"
                                            : isFailed
                                                ? "Analysis needs attention"
                                                : "Your analysis is in progress"}
                                </h2>

                                {/* Backend Message */}
                                <p className="mt-2 max-w-lg text-sm leading-6 text-[#617887]">
                                    {isPatientError
                                        ? "We could not retrieve your patient information. Please try again."
                                        : analysisStatus?.message ??
                                        (isLoading
                                            ? "Retrieving your analysis information. Please wait."
                                            : isStatusError
                                                ? "We could not retrieve the latest analysis status."
                                                : "Waiting for the backend to provide an update.")}
                                </p>

                            </div>

                            {/* Patient Information */}
                            <div className="mt-7 flex flex-col gap-3 rounded-xl bg-[#F4F8FA] p-4 sm:flex-row sm:items-center sm:justify-between">

                                <div className="flex min-w-0 items-center gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#2867A8]">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            className="h-5 w-5"
                                        >
                                            <path
                                                d="M6 3H14L19 8V20C19 20.55 18.55 21 18 21H6C5.45 21 5 20.55 5 20V4C5 3.45 5.45 3 6 3Z"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinejoin="round"
                                            />
                                            <path
                                                d="M14 3V8H19M8 13H16M8 16H14"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </div>

                                    <div className="min-w-0">

                                        <p className="truncate text-sm font-bold text-[#0B2535]">
                                            {patient?.name ?? "Patient sample"}
                                        </p>

                                        <p className="mt-0.5 text-xs text-[#617887]">
                                            Patient sample
                                            {patient?.assembly
                                                ? ` · ${patient.assembly}`
                                                : ""}
                                        </p>

                                    </div>

                                </div>

                                <span className="w-fit shrink-0 rounded-md bg-[#E8F5F2] px-3 py-1.5 text-[10px] font-bold text-[#28766F]">
                                    {isLoading
                                        ? "Loading..."
                                        : isPatientError
                                            ? "Unavailable"
                                            : isFailed
                                                ? "Needs attention"
                                                : formatStatus(status)}
                                </span>

                            </div>

                            {/* Analysis Status */}
                            <div className="mt-6">

                                <div className="mb-4 flex items-center justify-between gap-3">

                                    <h3 className="text-sm font-semibold text-[#0B2535]">
                                        Analysis status
                                    </h3>

                                    {analysisStatus?.engine && (
                                        <span className="text-[10px] font-medium text-[#82919A]">
                                            Engine: {analysisStatus.engine}
                                        </span>
                                    )}

                                </div>

                                {/* Overall Status */}
                                <div className="flex items-center justify-between gap-3 py-3">

                                    <div className="flex items-center gap-3">

                                        <span
                                            className={`flex h-6 w-6 items-center justify-center rounded-full ${isCompleted
                                                    ? "bg-[#E8F5F2] text-[#28766F]"
                                                    : isFailed
                                                        ? "bg-red-50 text-red-500"
                                                        : "bg-[#F0F5F7] text-[#617887]"
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                                                    <path
                                                        d="M4 10L8 14L16 6"
                                                        stroke="currentColor"
                                                        strokeWidth="1.8"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            ) : isFailed ? (
                                                <span className="text-sm font-bold">!</span>
                                            ) : (
                                                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                                                    <circle
                                                        cx="10"
                                                        cy="10"
                                                        r="7"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                    />
                                                </svg>
                                            )}
                                        </span>

                                        <span className="text-sm font-medium text-[#0B2535]">
                                            Overall analysis
                                        </span>

                                    </div>

                                    <span
                                        className={`text-xs font-medium ${isFailed
                                                ? "text-red-600"
                                                : "text-[#28766F]"
                                            }`}
                                    >
                                        {isLoading
                                            ? "Loading"
                                            : formatStatus(status)}
                                    </span>

                                </div>

                                {/* Dynamic Gene Jobs */}
                                {geneJobs.length > 0 ? (
                                    <div className="divide-y divide-[#EDF1F3]">

                                        {geneJobs.map(([gene, geneStatus]) => {

                                            const normalizedGeneStatus =
                                                geneStatus.toLowerCase()

                                            const geneCompleted = [
                                                "completed",
                                                "complete",
                                                "success",
                                                "done",
                                            ].includes(normalizedGeneStatus)

                                            const geneFailed = [
                                                "failed",
                                                "error",
                                            ].includes(normalizedGeneStatus)

                                            return (
                                                <div
                                                    key={gene}
                                                    className="flex items-center justify-between gap-3 py-3"
                                                >

                                                    <div className="flex items-center gap-3">

                                                        <span
                                                            className={`flex h-6 w-6 items-center justify-center rounded-full ${geneCompleted
                                                                    ? "bg-[#E8F5F2] text-[#28766F]"
                                                                    : geneFailed
                                                                        ? "bg-red-50 text-red-500"
                                                                        : "bg-[#F0F5F7] text-[#82919A]"
                                                                }`}
                                                        >
                                                            {geneCompleted ? (
                                                                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                                                                    <path
                                                                        d="M4 10L8 14L16 6"
                                                                        stroke="currentColor"
                                                                        strokeWidth="1.8"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                    />
                                                                </svg>
                                                            ) : (
                                                                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                                                                    <circle
                                                                        cx="10"
                                                                        cy="10"
                                                                        r="7"
                                                                        stroke="currentColor"
                                                                        strokeWidth="1.5"
                                                                    />
                                                                </svg>
                                                            )}
                                                        </span>

                                                        <span className="text-sm font-medium text-[#0B2535]">
                                                            {gene}
                                                        </span>

                                                    </div>

                                                    <span
                                                        className={`text-xs font-medium ${geneFailed
                                                                ? "text-red-600"
                                                                : geneCompleted
                                                                    ? "text-[#28766F]"
                                                                    : "text-[#617887]"
                                                            }`}
                                                    >
                                                        {formatGeneStatus(geneStatus)}
                                                    </span>

                                                </div>
                                            )
                                        })}

                                    </div>
                                ) : (
                                    <p className="rounded-lg bg-[#F8FAFB] px-4 py-3 text-xs leading-5 text-[#82919A]">
                                        {isLoading
                                            ? "Retrieving gene processing information..."
                                            : "Gene-specific processing information has not been provided by the backend yet."}
                                    </p>
                                )}

                            </div>

                            {/* API Error */}
                            {isStatusError && !isFailed && (
                                <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                                    <p className="text-sm text-amber-800">
                                        Unable to fetch the latest analysis status.
                                        Please check your connection.
                                    </p>
                                </div>
                            )}

                            {/* Analysis Failed */}
                            {isFailed && (
                                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4">
                                    <p className="text-sm text-red-700">
                                        The backend reported that the analysis could
                                        not be completed. Please contact support if
                                        the problem continues.
                                    </p>
                                </div>
                            )}

                            {/* Retry Button */}
                            {(isFailed || isStatusError || isPatientError) && (
                                <div className="mt-5 flex justify-center">

                                    <button
                                        type="button"
                                        onClick={handleRetry}
                                        disabled={isFetching}
                                        className="rounded-lg bg-[#2867A8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1F548C] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isFetching
                                            ? "Checking..."
                                            : "Check status again"}
                                    </button>

                                </div>
                            )}

                        </section>

                        {/* Bottom Information */}
                        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-3 px-3">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#82919A]"
                            >
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="9"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <path
                                    d="M12 11V16M12 8H12.01"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                />
                            </svg>

                            <p className="text-xs leading-5 text-[#82919A] sm:text-sm">
                                Analysis information is retrieved directly from
                                the backend. Missing or unavailable data will
                                not be treated as a normal result.
                            </p>

                        </div>

                        {/* Back to Workspace */}
                        <div className="mt-8 flex justify-center">

                            <Link
                                to="/overview"
                                className="group inline-flex items-center gap-3 text-xs font-bold text-[#2867A8] transition hover:text-[#174B7D]"
                            >
                                Back to workspace

                                <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                >
                                    <path
                                        d="M4 10H16M11 5L16 10L11 15"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </Link>

                        </div>

                    </div>

                </main>

            </div>

        </div>
    )
}

export default ProcessingPage
