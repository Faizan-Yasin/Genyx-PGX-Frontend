import { Controller, type Control } from "react-hook-form"

import { useInView } from "../../hooks/useInView"
import type { UploadVcfFormValues } from "../../features/patients/schemas/uploadVcfSchema"

interface UploadPageUploadProps {
    control: Control<UploadVcfFormValues>
    error?: string
    disabled?: boolean
}

const UploadPageUpload = ({
    control,
    error,
    disabled = false,
}: UploadPageUploadProps) => {
    const {
        ref: uploadRef,
        isInView: uploadInView,
    } = useInView()

    return (
        <section
            ref={uploadRef}
            className={`rounded-2xl border border-[#DDE7EA] bg-white p-4 sm:p-6 shadow-2xs transition-all duration-1000 ease-out
                ${uploadInView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }
            `}
        >
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[14px] sm:text-[15px] font-bold text-[#0B2535]">
                    Genetic data file
                </h2>

                <span className="text-[11px] sm:text-[12px] font-medium text-[#617887]">
                    Step 1 of 3
                </span>
            </div>

            <Controller
                name="file"
                control={control}
                render={({ field: { onChange, ref, value } }) => (
                    <>
                        <label
                            htmlFor="file-upload"
                            className={`flex min-h-44 sm:min-h-50 flex-col items-center justify-center rounded-xl border border-dashed border-[#9CB9C9] bg-[#F9FCFD] p-4 text-center transition-colors
                                ${disabled
                                    ? "cursor-not-allowed opacity-60"
                                    : "cursor-pointer hover:bg-[#F3F9FB]"
                                }
                            `}
                        >
                            <div className="mb-3 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#EAF3FA]">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                >
                                    <path
                                        d="M9.5875 13.9208V0.920837M15.0042 6.3375L9.5875 0.920837L4.17084 6.3375M0.920837 13.9208V18.2542H18.2542V13.9208"
                                        stroke="#265D9E"
                                        strokeWidth="1.84167"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <h3 className="text-[15px] sm:text-[17px] font-bold text-[#0B2535]">
                                Drag your VCF file here
                            </h3>

                            <p className="mt-1 text-[12px] sm:text-[13px] text-[#617887]">
                                or choose a file from your device
                            </p>

                            <span className="mt-4 rounded-xl bg-[#2867A8] px-5 py-2 text-[12px] sm:px-6 sm:py-2.5 sm:text-[13px] font-bold text-white shadow-2xs">
                                Choose file
                            </span>

                            <input
                                id="file-upload"
                                ref={ref}
                                type="file"
                                accept=".vcf,.gz"
                                disabled={disabled}
                                className="hidden"
                                onChange={(event) => {
                                    const file = event.target.files?.[0]

                                    onChange(file ?? undefined)

                                    event.target.value = ""
                                }}
                            />
                        </label>

                        {value && (
                            <div className="mt-3 rounded-lg bg-[#F1F7F8] px-3.5 py-2 text-[12px] text-[#526A79] break-all">
                                Selected file:{" "}
                                <span className="font-semibold text-[#0B2535]">
                                    {value.name}
                                </span>
                            </div>
                        )}
                    </>
                )}
            />

            {error && (
                <p className="mt-2 text-xs text-red-600" role="alert">
                    {error}
                </p>
            )}

            <div className="mt-4 flex flex-col justify-between gap-2 text-[12px] sm:flex-row sm:items-center">
                <span className="text-[#617887]">
                    VCF or compressed VCF · .vcf / .vcf.gz
                </span>
            </div>
        </section>
    )
}

export default UploadPageUpload