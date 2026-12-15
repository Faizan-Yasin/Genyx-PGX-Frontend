
import { useInView } from "../../hooks/useInView"

interface ProcessingIntroProps {
    status?: string
    isFailed?: boolean
}

const ProcessingIntro = ({
    status,
    isFailed = false,
}: ProcessingIntroProps) => {

    const { ref: introRef, isInView: introInView } = useInView()
    const { ref: statusRef, isInView: statusInView } = useInView()

    const formattedStatus = status
        ? status.replace(/[_-]/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
        : "Checking status"

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

            {/* Intro Content */}
            <div
                ref={introRef}
                className={`transition-all duration-1000 ease-out ${
                    introInView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-5"
                }`}
            >
                <span className="inline-flex rounded-md bg-[#EAF5F2] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#28766F] uppercase">
                    ANALYSIS
                </span>

                <h1 className="mt-2 text-[22px] leading-tight font-bold tracking-[-0.5px] text-[#0B2535] sm:text-[32px]">
                    Making sense of your data.
                </h1>

                <p className="mt-1 text-[13px] sm:text-[14px] text-[#526A79]">
                    Follow the analysis status as your genetic data is processed.
                </p>
            </div>

            {/* Analysis Status */}
            <div
                ref={statusRef}
                className={`shrink-0 sm:mt-2 transition-all duration-1000 ease-out ${
                    statusInView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-5"
                }`}
            >
                <div
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-bold ${
                        isFailed
                            ? "bg-red-50 text-red-600"
                            : "bg-[#EAF5F2] text-[#28766F]"
                    }`}
                >
                    {!isFailed && (
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#28766F]" />
                    )}

                    {isFailed ? "Analysis Failed" : formattedStatus}
                </div>
            </div>

        </div>
    )
}

export default ProcessingIntro
