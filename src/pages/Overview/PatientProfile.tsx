import { useMyPatient } from "../../features/patients/hooks/useMyPatient"
import { useAnalysisStatus } from "../../features/patients/hooks/useAnalysisStatus"
import { useInView } from "../../hooks/useInView"

const sectionIcons = {
    user: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
    ),
    dna: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M7 3c0 9 10 9 10 18M17 3c0 9-10 9-10 18" />
            <path d="M7 7h10M7 17h10M9 12h6" />
        </svg>
    ),
    pill: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M10.5 3.5a7 7 0 0 1 10 10l-7 7a7 7 0 0 1-10-10z" />
            <path d="m8 16 8-8" />
        </svg>
    ),
    activity: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M3 12h4l3-8 4 16 3-8h4" />
        </svg>
    ),
}

const InfoItem = ({
    label,
    value,
}: {
    label: string
    value: string | number | null | undefined
}) => (
    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
        <p className="text-[11px] font-medium text-[#617887]">
            {label}
        </p>

        <p className="mt-1 wrap-break-words text-[13px] font-semibold text-[#0B2535]">
            {value || "N/A"}
        </p>
    </div>
)

const SectionHeading = ({
    title,
    icon,
}: {
    title: string
    icon: keyof typeof sectionIcons
}) => (
    <div className="mb-3 flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF5F2] text-[#358783]">
            {sectionIcons[icon]}
        </div>

        <h3 className="text-[13px] font-bold text-[#0B2535]">
            {title}
        </h3>
    </div>
)

const Status = ({ value }: { value?: string }) => {
    const status = value?.toLowerCase() || ""

    const color =
        status === "completed" || status === "success"
            ? "bg-emerald-50 text-emerald-700"
            : status === "failed" || status === "error"
                ? "bg-red-50 text-red-600"
                : status === "pending" || status === "processing"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-[#EAF5F2] text-[#28766F]"

    return (
        <span className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize ${color}`}>
            {value || "N/A"}
        </span>
    )
}

const formatDate = (date?: string) => {
    if (!date) return "N/A"

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
        return "N/A"
    }

    return parsedDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

const PatientProfile = () => {
    const {
        data: patient,
        isLoading: isPatientLoading,
        isError: patientError,
    } = useMyPatient()

    const {
        data: analysisStatus,
        isLoading: isAnalysisLoading,
        isError: analysisError,
    } = useAnalysisStatus(patient?.id)

    const {
        ref: patientRef,
        isInView: patientInView,
    } = useInView()

    const geneJobs = Object.entries(analysisStatus?.gene_jobs || {})

    return (
        <div
            ref={patientRef}
            className={`rounded-2xl border border-[#DDE7EA] bg-white p-4 shadow-2xs transition-all duration-1000 ease-out sm:p-5 ${patientInView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
         >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-[15px] font-bold text-[#0B2535]">
                        Patient Profile
                    </h2>

                    <p className="mt-1 text-[12px] text-[#617887]">
                        Your personal and pharmacogenomics information
                    </p>
                </div>

                <span className="rounded-md bg-[#EAF5F2] px-3 py-1 text-[11px] font-semibold text-[#28766F]">
                    Patient Information
                </span>
            </div>

            {isPatientLoading && (
                <div className="mt-5 flex items-center justify-center gap-2 text-[12px] text-[#617887]">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#DCE8E8] border-t-[#246D69]" />
                </div>
            )}

            {patientError && (
                <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3">
                    <p className="text-[12px] text-red-600">
                        Unable to load patient profile. Please try again.
                    </p>
                </div>
            )}

            {!isPatientLoading && !patientError && patient && (
                <div className="mt-5 space-y-5">

                    <section>
                        <SectionHeading
                            title="Personal Information"
                            icon="user"
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <InfoItem label="Patient Name" value={patient.name} />
                            <InfoItem label="Patient ID" value={patient.id} />
                            <InfoItem label="Date of Birth" value={formatDate(patient.dob)} />
                            <InfoItem label="Medical Record Number" value={patient.mrn} />
                            <InfoItem label="Sex" value={patient.sex} />
                            <InfoItem label="Registration Date" value={formatDate(patient.created_at)} />
                            <InfoItem label="User ID" value={patient.user_id} />
                            <InfoItem label="Antares Patient ID" value={patient.antares_patient_id} />
                            <InfoItem label="Accession Number" value={patient.accession_number} />
                        </div>
                    </section>

                    <div className="border-t border-[#E7EEF0]" />

                    <section>
                        <SectionHeading
                            title="Pharmacogenomics Information"
                            icon="dna"
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                            <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                                <p className="text-[11px] font-medium text-[#617887]">
                                    VCF Status
                                </p>

                                <div className="mt-2">
                                    <Status value={patient.vcf_status} />
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                                <p className="text-[11px] font-medium text-[#617887]">
                                    Analysis Status
                                </p>

                                <div className="mt-2">
                                    <Status value={patient.analysis_status} />
                                </div>
                            </div>

                            <InfoItem label="Risk Level" value={patient.risk_level} />
                            <InfoItem label="Genome Assembly" value={patient.assembly} />
                            <InfoItem label="Pipeline Mode" value={patient.pipeline_mode} />
                        </div>
                    </section>

                    <div className="border-t border-[#E7EEF0]" />

                    <section>
                        <SectionHeading
                            title="Current Medications"
                            icon="pill"
                        />

                        <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                            {patient.medications?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {patient.medications.map((medication, index) => (
                                        <span
                                            key={`${medication}-${index}`}
                                            className="rounded-full border border-[#DDE7EA] bg-white px-3 py-1.5 text-[12px] font-medium text-[#0B2535]"
                                        >
                                            {medication}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[12px] text-[#617887]">
                                    No medications available.
                                </p>
                            )}
                        </div>
                    </section>

                    <div className="border-t border-[#E7EEF0]" />

                    <section>
                        <SectionHeading
                            title="Analysis Details"
                            icon="activity"
                        />

                        {isAnalysisLoading ? (
                            <p className="text-[12px] text-[#617887]">
                                Loading analysis details...
                            </p>
                        ) : analysisError ? (
                            <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                                <p className="text-[12px] text-red-600">
                                    Unable to load analysis details.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                                        <p className="text-[11px] font-medium text-[#617887]">
                                            Analysis Status
                                        </p>

                                        <div className="mt-2">
                                            <Status value={analysisStatus?.status} />
                                        </div>
                                    </div>

                                    <InfoItem
                                        label="Analysis Engine"
                                        value={analysisStatus?.engine}
                                    />
                                </div>

                                <InfoItem
                                    label="Analysis Message"
                                    value={analysisStatus?.message}
                                />

                                <div className="rounded-xl border border-[#E7EEF0] bg-[#F8FAFB] p-3">
                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <h4 className="text-[12px] font-bold text-[#0B2535]">
                                            Gene Analysis Jobs
                                        </h4>

                                        <span className="rounded-md bg-[#EAF4F5] px-2.5 py-1 text-[10px] font-semibold text-[#287A80]">
                                            {geneJobs.length} Genes
                                        </span>
                                    </div>

                                    {geneJobs.length > 0 ? (
                                        <div className="space-y-2">
                                            {geneJobs.map(([gene, status]) => (
                                                <div
                                                    key={gene}
                                                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E7EEF0] bg-white px-3 py-2"
                                                >
                                                    <span className="text-[12px] font-semibold text-[#0B2535]">
                                                        {gene}
                                                    </span>

                                                    <Status value={status} />
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-[12px] text-[#617887]">
                                            No gene analysis jobs available.
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            )}
        </div>
    )
}

export default PatientProfile
