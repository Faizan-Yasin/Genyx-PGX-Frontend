import { Link } from "react-router"

interface ReportsEmptyStateProps {
    isAnalysisRunning: boolean
    isFetching: boolean
    onRefresh: () => void
}

const ReportsEmptyState = ({
    isAnalysisRunning,
    isFetching,
    onRefresh,
}: ReportsEmptyStateProps) => {
    return (
        <div className="rounded-2xl border border-[#DDE7EA] bg-white p-6 sm:p-8 text-center shadow-2xs">
            <h2 className="text-[17px] font-bold text-[#0B2535]">
                {isAnalysisRunning
                    ? "Your analysis is still running"
                    : "No analysis results available yet"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[13px] text-[#617887]">
                {isAnalysisRunning
                    ? "We are still processing your VCF file. You can monitor live gene job progress on the processing page."
                    : "Upload a VCF file and run pharmacogenomic analysis to view your detailed report here."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
                {isAnalysisRunning ? (
                    <Link
                        to="/analysis/processing"
                        className="rounded-xl bg-[#2867A8] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#1E5288]"
                    >
                        View live progress
                    </Link>
                ) : (
                    <Link
                        to="/analysis"
                        className="rounded-xl bg-[#2867A8] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#1E5288]"
                    >
                        Upload VCF & Analyze
                    </Link>
                )}
                <button
                    type="button"
                    disabled={isFetching}
                    onClick={() => {
                        if (!isFetching) {
                            onRefresh()
                        }
                    }}
                    className="rounded-xl border border-[#DDE7EA] bg-white px-5 py-2.5 text-[13px] font-bold text-[#0B2535] hover:bg-[#F4F8FA] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isFetching ? "Refreshing..." : "Refresh"}
                </button>
            </div>
        </div>
    )
}

export default ReportsEmptyState