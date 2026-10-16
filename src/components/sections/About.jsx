import { Code2, Database, GraduationCap } from "lucide-react";

const highlights = [
    {
        icon: Code2,
        title: "Full-Stack Development",
        description:
            "Building web applications using Laravel, PHP, React, and TypeScript, from backend logic to responsive user interfaces.",
    },
    {
        icon: Database,
        title: "Backend & Database Development",
        description:
            "Developing REST APIs, managing relational databases, and implementing application features that support real-world workflows.",
    },
    {
        icon: GraduationCap,
        title: "Continuous Improvement",
        description:
            "Applying my skills through real-world projects while continuously improving my coding practices and exploring new technologies.",
    },
];

const technologies = [
    "Laravel",
    "PHP",
    "React",
    "TypeScript",
    "MySQL",
    "PostgreSQL",
    "Livewire",
    "Git",
];

export default function About() {
    return (
        <section
            id="about"
            className="scroll-mt-24 bg-neutral-900 px-6 py-24 text-white"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Heading */}
                <div className="animate-fade-up mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FC4C02]">
                        Get to Know Me
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                        About <span className="text-[#FC4C02]">Me.</span>
                    </h2>
                </div>

                {/* About Content */}
                <div className="grid gap-12 md:grid-cols-2 md:items-start">
                    {/* About Description */}
                    <div className="animate-fade-up animation-delay-200">
                        <h3 className="mb-5 text-2xl font-semibold">
                            Turning Ideas Into Practical Solutions
                        </h3>

                        <p className="mb-4 leading-8 text-neutral-400">
                            I'm a Computer Science student and aspiring
                            full-stack developer focused on building practical
                            web and mobile applications. I enjoy turning
                            requirements into functional systems that solve
                            real-world problems.
                        </p>

                        <p className="leading-8 text-neutral-400">
                            My project experience includes C.Y.C.L.E., a cyclist
                            assistance platform with geolocation and real-time
                            service tracking, and an AICS management system
                            built with Laravel and Livewire. These projects have
                            helped me develop my skills in backend development,
                            database management, API integration, and user
                            interface development.
                        </p>

                        {/* Technology Badges */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            {technologies.map((technology, index) => (
                                <span
                                    key={technology}
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                    className="animate-fade-up rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#FC4C02] hover:bg-[#FC4C02]/10 hover:text-[#FC4C02]"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-4">
                        {highlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    style={{
                                        animationDelay: `${index * 150}ms`,
                                    }}
                                    className="group flex animate-fade-up gap-4 rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FC4C02]/50 hover:shadow-[0_0_24px_rgba(252,76,2,0.08)]"
                                >
                                    {/* Icon */}
                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#FC4C02]/10 text-[#FC4C02] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FC4C02] group-hover:text-white">
                                        <Icon size={24} />
                                    </div>

                                    {/* Card Content */}
                                    <div>
                                        <h4 className="mb-2 font-semibold transition-colors duration-300 group-hover:text-[#FC4C02]">
                                            {item.title}
                                        </h4>

                                        <p className="text-sm leading-6 text-neutral-400">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
