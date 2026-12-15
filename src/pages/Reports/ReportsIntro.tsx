import { useEffect, useRef, useState } from "react"
import { useInView } from "../../hooks/useInView"
import {
    downloadPatientReportCsvApi,
    downloadPatientReportPdfApi,
} from "../../features/patients/api/patientApi"

interface ReportsIntroProps {
    patientId?: string
    patientName?: string
    accessionNumber?: string
    assembly?: string
    engine?: string
    pypgxVersion?: string
    riskLevel?: string
    hasResults?: boolean
}

const triggerBlobDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
}

const ReportsIntro = ({
    patientId,
    patientName,
    accessionNumber,
    assembly,
    engine,
    pypgxVersion,
    riskLevel,
    hasResults = false,
}: ReportsIntroProps) => {
    const { ref: introRef, isInView: introInView } = useInView()
    const { ref: downloadRef, isInView: downloadInView } = useInView<HTMLDivElement>()

    const menuContainerRef = useRef<HTMLDivElement | null>(null)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [downloadingType, setDownloadingType] = useState<"pdf" | "csv" | null>(null)
    const [downloadError, setDownloadError] = useState<string | null>(null)

    useEffect(() => {
        if (!isMenuOpen) return

        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuContainerRef.current &&
                !menuContainerRef.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false)
            }
        }

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleEscape)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscape)
        }
    }, [isMenuOpen])

    const handleDownload = async (format: "pdf" | "csv") => {
        if (!patientId) return
        setIsMenuOpen(false)
        setDownloadError(null)
        setDownloadingType(format)

        try {
            const blob =
                format === "pdf"
                    ? await downloadPatientReportPdfApi(patientId)
                    : await downloadPatientReportCsvApi(patientId)

            const safeName = (accessionNumber || patientId).replace(/[^a-zA-Z0-9_-]/g, "_")
            triggerBlobDownload(blob, `pgx-report-${safeName}.${format}`)
        } catch {
            setDownloadError(`Unable to download ${format.toUpperCase()} report. Please try again.`)
        } finally {
            setDownloadingType(null)
        }
    }

    const metadataParts = [
        patientName || "Patient",
        accessionNumber ? `Accession: ${accessionNumber}` : null,
        assembly ? `Assembly: ${assembly}` : null,
        engine ? `Engine: ${engine}${pypgxVersion ? ` v${pypgxVersion}` : ""}` : null,
    ].filter(Boolean)

    const isDisabled = !patientId || !hasResults || downloadingType !== null

    return (
        <div className="relative z-30 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div
                ref={introRef}
                className={`transition-all duration-1000 ease-out ${introInView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
                    }`}
            >
                <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-md bg-[#EAF5F2] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#28766F] uppercase">
                        CLINICAL PGX REPORT
                    </span>
                    {riskLevel && (
                        <span className="inline-flex rounded-md bg-[#EDF6FA] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#2867A8] uppercase">
                            {riskLevel}
                        </span>
                    )}
                </div>

                <h1 className="mt-2 text-[22px] leading-tight font-bold tracking-[-0.5px] text-[#0B2535] sm:text-[32px]">
                    Your pharmacogenomic overview
                </h1>

                <p className="mt-1 text-[13px] sm:text-[14px] text-[#526A79]">
                    {metadataParts.join(" · ")}
                </p>
            </div>

            <div
                ref={downloadRef}
                className={`flex flex-col items-start sm:items-end gap-2 shrink-0 sm:mt-2 transition-all duration-1000 ease-out ${downloadInView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
                    }`}
            >
                <div ref={menuContainerRef} className="relative">
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        disabled={isDisabled}
                        aria-haspopup="menu"
                        aria-expanded={isMenuOpen}
                        className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#2867A8] px-5 py-2.5 text-[13px] font-bold text-white shadow-2xs hover:bg-[#1E5288] transition-all hover:duration-200 ease-out hover:-translate-y-0.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1V10M8 10L4.5 6.5M8 10L11.5 6.5M1.5 13.5H14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                            {downloadingType === "pdf"
                                ? "Downloading PDF..."
                                : downloadingType === "csv"
                                    ? "Exporting CSV..."
                                    : "Download"}
                        </span>
                        <svg
                            width="11"
                            height="7"
                            viewBox="0 0 11 7"
                            fill="none"
                            className={`transition-transform duration-200 ${isMenuOpen ? "rotate-180" : ""}`}
                        >
                            <path d="M1 1L5.5 5.5L10 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isMenuOpen && (
                        <div
                            role="menu"
                            className="absolute left-0 right-0 z-40 mt-2 w-full overflow-hidden rounded-xl border border-[#DDE7EA] bg-white p-1.5 shadow-lg"
                        >
                            <button
                                type="button"
                                role="menuitem"
                                onClick={() => void handleDownload("pdf")}
                                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12px] font-semibold text-[#0B2535] hover:bg-[#F4F8FA] cursor-pointer"
                            >
                                <span>PDF</span>
                                <span className="rounded bg-[#EDF6FA] px-1.5 py-0.5 text-[10px] font-bold text-[#2867A8]">
                                    .pdf
                                </span>
                            </button>

                            <button
                                type="button"
                                role="menuitem"
                                onClick={() => void handleDownload("csv")}
                                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[12px] font-semibold text-[#0B2535] hover:bg-[#F4F8FA] cursor-pointer"
                            >
                                <span>CSV</span>
                                <span className="rounded bg-[#EAF5F2] px-1.5 py-0.5 text-[10px] font-bold text-[#28766F]">
                                    .csv
                                </span>
                            </button>
                        </div>
                    )}
                </div>

                {downloadError && (
                    <p className="text-[11px] font-medium text-red-600" role="alert">
                        {downloadError}
                    </p>
                )}
            </div>
        </div>
    )
}

export default ReportsIntro