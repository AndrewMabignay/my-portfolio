import { Code2, GraduationCap, Laptop } from "lucide-react";

const highlights = [
    {
        icon: Code2,
        title: "Web Development",
        description:
            "Building responsive web applications with modern frontend and backend technologies.",
    },
    {
        icon: Laptop,
        title: "Problem Solving",
        description:
            "Turning real-world problems into practical software solutions.",
    },
    {
        icon: GraduationCap,
        title: "Continuous Learning",
        description:
            "Improving my programming skills and exploring new technologies.",
    },
];

const technologies = ["React", "Laravel", "PHP", "MySQL", "JavaScript"];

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
                            Passionate About Building Useful Applications
                        </h3>

                        <p className="mb-4 leading-8 text-neutral-400">
                            I'm a Computer Science student with an interest in
                            software development, particularly in building web
                            and mobile applications that solve real-world
                            problems.
                        </p>

                        <p className="leading-8 text-neutral-400">
                            I work with technologies such as React, Laravel,
                            PHP, and MySQL. I enjoy learning new tools, solving
                            programming challenges, and developing applications
                            with practical features and user-friendly
                            interfaces.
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
