import { z } from "zod"

export const uploadVcfSchema = z.object({
    file: z
        .instanceof(File, {
            message: "Please select a VCF file",
        })
        .refine(
            (file) => {
                const fileName = file.name.toLowerCase()

                return (
                    fileName.endsWith(".vcf") ||
                    fileName.endsWith(".vcf.gz")
                )
            },
            {
                message: "Only .vcf and .vcf.gz files are allowed",
            }
        ),

    genome: z.enum(["GRCh37", "GRCh38"], {
        message: "Please select a reference genome",
    }),

    sampleId: z.string().optional(),

    authorized: z
        .boolean()
        .refine((value) => value === true, {
            message: "Authorization is required",
        }),
})

export type UploadVcfFormValues = z.infer<typeof uploadVcfSchema>
