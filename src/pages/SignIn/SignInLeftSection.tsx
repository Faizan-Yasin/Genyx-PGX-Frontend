import { useInView } from "../../hooks/useInView"

const SignInLeftSection = () => {

    const { ref: LeftSectionRef, isInView: LeftSectionInView } = useInView()

    return (
        <section
            ref={LeftSectionRef}
            className={`relative hidden flex-col justify-between overflow-hidden bg-[#0B2535] p-10 text-white lg:flex xl:p-14 transition-all duration-1000 ease-out ${LeftSectionInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"}`}>
            <div className="relative z-10">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-[#B9DCD7]">
                    PRECISION PHARMACOGENOMICS
                </span>

                <h1 className="mt-10 max-w-md text-4xl font-semibold leading-tight xl:text-5xl">
                    Better insights.
                    <span className="block text-[#65B6A9]">
                        Better decisions.
                    </span>
                </h1>

                <p className="mt-6 max-w-md text-base leading-7 text-white/65">
                    Access your pharmacogenomic insights and discover
                    how your genetic information can support more
                    personalized healthcare decisions.
                </p>
            </div>

            <div className="relative z-10 mt-16">
                <div className="mb-6 h-px w-full bg-white/15" />

                <p className="text-sm leading-6 text-white/60">
                    Empowering personalized medicine through
                    pharmacogenomics.
                </p>

                <p className="mt-3 text-xs text-white/40">
                    © {new Date().getFullYear()} Genyx PGx. All rights reserved.
                </p>
            </div>

            <div className="absolute -right-28 top-20 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-16 top-32 h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#246D69]/30 blur-3xl" />
        </section>
    )
}

export default SignInLeftSection
