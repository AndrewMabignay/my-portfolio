import { BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";

const experiences = [
    {
        type: "experience",
        role: "IT Intern / OJT",
        organization: "Municipality of Angono, Rizal",
        period: "OJT / Practicum",
        description:
            "Contributed to the development of the AICS Management System using Laravel, Livewire, and PostgreSQL to support assistance record management and administrative workflows.",
        location: "Angono, Rizal",
    },
    {
        type: "experience",
        role: "Student Apprentice / Virtual Assistant",
        organization: "Consultare Inc.",
        period: "Previous Experience",
        description:
            "Assisted with compliance and annual review tasks, software data handling, and online research for US business contact information.",
        location: "",
    },
    {
        type: "experience",
        role: "Student Assistant",
        organization: "MIS Department — NCBA Taytay",
        period: "Student Assistant",
        description:
            "Assist with tasks and activities within the Management Information Systems department while supporting day-to-day departmental operations.",
        location: "Taytay, Rizal",
    },
    {
        type: "education",
        role: "BS Computer Science",
        organization: "National College of Business and Arts",
        period: "2023 – 2027",
        description:
            "Currently pursuing a degree in Computer Science, developing skills in programming, web development, database management, and software application development.",
        location: "Taytay, Rizal",
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="scroll-mt-24 bg-neutral-950 px-6 py-24 text-white"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Heading */}
                <div className="animate-fade-up mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FC4C02]">
                        My Background
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                        Experience &{" "}
                        <span className="text-[#FC4C02]">Education.</span>
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-neutral-400">
                        My professional experience and academic journey in
                        technology and software development.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative ml-3 space-y-8 border-l border-neutral-800 pl-8">
                    {experiences.map((item, index) => {
                        const Icon =
                            item.type === "education"
                                ? GraduationCap
                                : BriefcaseBusiness;

                        return (
                            <article
                                key={item.role}
                                style={{ animationDelay: `${index * 180}ms` }}
                                className="group animate-fade-up relative"
                            >
                                {/* Timeline Icon */}
                                <div className="absolute -left-[3.05rem] flex size-10 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-[#FC4C02] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FC4C02]/60 group-hover:bg-[#FC4C02]/10 group-hover:shadow-[0_0_18px_rgba(252,76,2,0.18)]">
                                    <Icon
                                        size={19}
                                        className="transition-transform duration-300 group-hover:rotate-6"
                                    />
                                </div>

                                {/* Experience Card */}
                                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FC4C02]/50 hover:shadow-[0_0_28px_rgba(252,76,2,0.08)]">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#FC4C02]">
                                            {item.type === "education"
                                                ? "Education"
                                                : "Experience"}
                                        </span>

                                        <span className="rounded-full border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-400 transition-colors duration-300 group-hover:border-[#FC4C02]/30 group-hover:text-neutral-300">
                                            {item.period}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-xl font-semibold transition-colors duration-300 group-hover:text-[#FC4C02]">
                                        {item.role}
                                    </h3>

                                    <p className="mt-1 font-medium text-neutral-300">
                                        {item.organization}
                                    </p>

                                    <p className="mt-4 text-sm leading-7 text-neutral-400">
                                        {item.description}
                                    </p>

                                    {item.location && (
                                        <p className="mt-4 flex items-center gap-2 text-sm text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400">
                                            <MapPin
                                                size={15}
                                                className="text-[#FC4C02] transition-transform duration-300 group-hover:-translate-y-0.5"
                                            />
                                            {item.location}
                                        </p>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
