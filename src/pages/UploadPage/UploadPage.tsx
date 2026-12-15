import { useRef } from "react"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import Sidebar from "../../components/Sidebar"
import { useSidebar } from "../../hooks/useSidebar"
import { useInView } from "../../hooks/useInView"

import UploadPageHeader from "./UploadPageHeader"
import UploadPageInto from "./UploadPageInto"
import UploadPageProgress from "./UploadPageProgress"
import UploadPageUpload from "./UploadPageUpload"
import UploadPageInfo from "./UploadPageInfo"

import {
    uploadVcfSchema,
    type UploadVcfFormValues,
} from "../../features/patients/schemas/uploadVcfSchema"

import { useMyPatient } from "../../features/patients/hooks/useMyPatient"
import { useUploadVcf } from "../../features/patients/hooks/useUploadVcf"
import { useUpdatePatientAssembly } from "../../features/patients/hooks/useUpdatePatientAssembly"

import { useNavigate } from "react-router"

import { useTriggerAnalysis } from "../../features/patients/hooks/useTriggerAnalysis"

const UploadPage = () => {

    // Patient data
    const { data: patient, isLoading: isPatientLoading } = useMyPatient()

    // API mutations
    const uploadMutation = useUploadVcf()
    const assemblyMutation = useUpdatePatientAssembly()

    const triggerMutation = useTriggerAnalysis()

    const navigate = useNavigate()

    // Track uploaded file during the current page session
    const uploadedFileRef = useRef<File | null>(null)

    // Form configuration
    const {
        register,
        control,
        handleSubmit,
        setError,
        clearErrors,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<UploadVcfFormValues>({
        resolver: zodResolver(uploadVcfSchema),

        defaultValues: {
            sampleId: "",
            authorized: false,
        },

        mode: "onSubmit",
    })

    // Sidebar
    const {
        isSidebarOpen,
        setIsSidebarOpen,
    } = useSidebar()

    // Animation hooks
    const {
        ref: firstfieldRef,
        isInView: firstfieldInView,
    } = useInView()

    const {
        ref: secondfieldRef,
        isInView: secondfieldInView,
    } = useInView()

    const {
        ref: authorizationRef,
        isInView: authorizationInView,
    } = useInView()

    // Form submission

    const onSubmit = async (values: UploadVcfFormValues) => {
        if (!patient?.id) {
            setError("root.server", {
                message: "Patient information is not available.",
            })
            return
        }

        clearErrors("root.server")

        try {
            // Step 1: Upload VCF file
            if (uploadedFileRef.current !== values.file) {
                await uploadMutation.mutateAsync({
                    patientId: patient.id,
                    file: values.file,
                })

                uploadedFileRef.current = values.file
            }

            // Step 2: Update genome assembly
            await assemblyMutation.mutateAsync({
                patientId: patient.id,
                assembly: values.genome,
            })

            // Step 3: Trigger analysis
            await triggerMutation.mutateAsync(patient.id)

            // Step 4: Navigate to processing page
            navigate("/analysis/processing", {
                replace: true,
            })

        } catch (error) {
            console.error("Analysis workflow failed.", error)

            setError("root.server", {
                message: triggerMutation.isError
                    ? "Your file was uploaded, but analysis could not be started. Please try again."
                    : uploadedFileRef.current === values.file
                        ? "VCF uploaded, but a later step failed. Please retry."
                        : "VCF upload failed. Please check your file and try again.",
            })
        }
    }


    const isProcessing =
        isSubmitting ||
        uploadMutation.isPending ||
        assemblyMutation.isPending ||
        triggerMutation.isPending

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F4F8FA]">

            <Sidebar
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
            />

            <div className="flex flex-1 flex-col h-full min-w-0">

                <UploadPageHeader
                    setIsSidebarOpen={setIsSidebarOpen}
                />

                <main className="flex-1 overflow-y-auto p-3.5 sm:p-6">

                    <div className="mx-auto max-w-300">

                        <UploadPageInto />

                        <UploadPageProgress />

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            noValidate
                            className="grid gap-5 xl:grid-cols-[1fr_280px]"
                        >

                            <div className="flex flex-col gap-4 sm:gap-5">

                                {/* VCF Upload */}

                                <UploadPageUpload
                                    control={control}
                                    error={errors.file?.message}
                                    disabled={isProcessing}
                                />

                                {/* Genome and Sample ID */}

                                <div className="grid gap-4 sm:grid-cols-2">

                                    <div
                                        ref={firstfieldRef}
                                        className={`transition-all duration-1000 ease-out
                                            ${firstfieldInView
                                                ? "opacity-100 translate-y-0 sm:translate-x-0"
                                                : "opacity-0 translate-y-5 sm:translate-y-0 sm:-translate-x-5"
                                            }
                                        `}
                                    >

                                        <label
                                            htmlFor="genome"
                                            className="mb-1.5 block text-[12px] font-bold text-[#0B2535]"
                                        >
                                            Reference genome
                                        </label>

                                        <div className="relative">

                                            <select
                                                id="genome"
                                                {...register("genome")}
                                                disabled={isProcessing}
                                                aria-invalid={!!errors.genome}
                                                className="h-10.5 w-full appearance-none rounded-xl border border-[#DDE7EA] bg-white px-3.5 text-[13px] text-[#0B2535] outline-none focus:border-[#2867A8] disabled:opacity-60"
                                            >
                                                <option value="">
                                                    Select genome build
                                                </option>

                                                <option value="GRCh37">
                                                    GRCh37 / hg19
                                                </option>

                                                <option value="GRCh38">
                                                    GRCh38 / hg38
                                                </option>

                                            </select>

                                            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] text-[#526A79]">
                                                <svg
                                                    width="11"
                                                    height="7"
                                                    viewBox="0 0 11 7"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M0.672913 0.672913L5.42291 5.42291L10.1729 0.672913"
                                                        stroke="#526A79"
                                                        strokeWidth="1.34583"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </span>

                                        </div>

                                        {errors.genome && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.genome.message}
                                            </p>
                                        )}

                                    </div>

                                    <div
                                        ref={secondfieldRef}
                                        className={`transition-all duration-1000 ease-out
                                            ${secondfieldInView
                                                ? "opacity-100 translate-y-0 lg:translate-x-0"
                                                : "opacity-0 translate-y-5 lg:translate-y-0 lg:translate-x-5"
                                            }
                                        `}
                                    >

                                        <label
                                            htmlFor="sample-id"
                                            className="mb-1.5 block text-[12px] font-bold text-[#0B2535]"
                                        >
                                            Sample ID (optional)
                                        </label>

                                        <input
                                            id="sample-id"
                                            type="text"
                                            {...register("sampleId")}
                                            disabled={isProcessing}
                                            placeholder="Enter a non-identifying label"
                                            className="h-10.5 w-full rounded-xl border border-[#DDE7EA] bg-white px-3.5 text-[13px] text-[#0B2535] outline-none placeholder:text-[#90A4AE] focus:border-[#2867A8] disabled:opacity-60"
                                        />

                                        {errors.sampleId && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.sampleId.message}
                                            </p>
                                        )}

                                    </div>

                                </div>

                                {/* Authorization */}

                                <div
                                    ref={authorizationRef}
                                    className={`flex flex-col gap-4 rounded-2xl border border-[#DDE7EA] bg-white p-4 sm:p-5 transition-all duration-1000 ease-out
                                        ${authorizationInView
                                            ? "opacity-100 translate-y-0 duration-1000"
                                            : "opacity-0 translate-y-5 duration-0"
                                        }
                                    `}
                                >

                                    <label className="flex items-start gap-2.5 cursor-pointer text-[12px] text-[#526A79]">

                                        <input
                                            type="checkbox"
                                            {...register("authorized")}
                                            disabled={isProcessing}
                                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#DDE7EA] accent-[#2867A8]"
                                        />

                                        <span>
                                            I am authorized to use this data and have read the data policy.
                                        </span>

                                    </label>

                                    {errors.authorized && (
                                        <p className="text-xs text-red-600">
                                            {errors.authorized.message}
                                        </p>
                                    )}

                                    {/* Server error */}

                                    {errors.root?.server && (
                                        <p
                                            className="text-sm text-red-600"
                                            role="alert"
                                        >
                                            {errors.root.server.message}
                                        </p>
                                    )}

                                    {/* Actions */}

                                    <div className="flex flex-col gap-3 border-t border-[#E1E9EC] pt-4 sm:flex-row sm:items-center sm:justify-between">

                                        <p className="text-[12px] text-[#617887]">
                                            Need help finding your VCF file? Read the data guide.
                                        </p>

                                        <button
                                            type="submit"
                                            disabled={
                                                !patient?.id ||
                                                isPatientLoading ||
                                                isProcessing
                                            }
                                            className="flex h-11 w-full sm:w-auto justify-center items-center gap-3 rounded-xl bg-[#2867A8] px-6 text-[13px] font-bold text-white transition-all hover:bg-[#1E5288] disabled:cursor-not-allowed disabled:bg-[#E7EEF1] disabled:text-[#91A5AF]"
                                        >

                                            <span>
                                                {isPatientLoading
                                                    ? "Loading patient..."
                                                    : uploadMutation.isPending
                                                        ? "Uploading file..."
                                                        : assemblyMutation.isPending
                                                            ? "Updating genome..."
                                                            : triggerMutation.isPending
                                                                ? "Starting analysis..."
                                                                : isSubmitting
                                                                    ? "Processing..."
                                                                    : "Review file"}
                                            </span>

                                            {!isProcessing && (
                                                <svg
                                                    width="10"
                                                    height="8"
                                                    viewBox="0 0 14 10"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M0.708344 4.87501H12.375M8.20834 9.04168L12.375 4.87501L8.20834 0.708344"
                                                        stroke="currentColor"
                                                        strokeWidth="1.41667"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            )}

                                        </button>

                                    </div>

                                </div>

                            </div>

                            {/* Upload Information */}

                            <UploadPageInfo />

                        </form>

                    </div>

                </main>

            </div>

        </div>
    )
}

export default UploadPage