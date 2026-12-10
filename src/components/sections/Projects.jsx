import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "C.Y.C.L.E.",
        category: "Web & Mobile Application",
        description:
            "A smart cyclist assistance platform that connects cyclists experiencing bicycle mechanical problems with nearby mechanics through geolocation, mechanic dispatch, real-time service tracking, and communication.",
        technologies: [
            "Laravel",
            "React",
            "TypeScript",
            "PostgreSQL",
            "Android",
            "MapLibre",
        ],
        image: "/images/cycle-project.png",
        github: "https://github.com/AndrewMabignay",
        demo: "https://mechanic-app-react.vercel.app/",
    },

    {
        title: "BillFlow",
        category: "Full-Stack Web Application",
        description:
            "An automated billing and payment reminder system designed to manage customers, invoices, payments, payment history, and automated notifications. Includes an admin dashboard and customer portal.",
        technologies: [
            "Vue.js",
            "TypeScript",
            "Express.js",
            "Prisma",
            "PostgreSQL",
            "Tailwind CSS",
        ],
        image: "/images/billflow-project.png",
        github: "https://github.com/AndrewMabignay",
        demo: "https://billing-flow.netlify.app/",
    },
    {
        title: "AICS Management System",
        category: "Web Application",
        description:
            "A municipal assistance management system developed to support the management of assistance records and related administrative workflows using Laravel and Livewire.",
        technologies: ["Laravel", "Livewire", "PHP", "PostgreSQL"],
        image: "/images/aics-project.png",
        github: "https://github.com/AndrewMabignay",
        demo: "",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="scroll-mt-24 bg-neutral-900 px-6 py-24 text-white"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Heading */}
                <div className="animate-fade-up mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FC4C02]">
                        My Work
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                        Featured{" "}
                        <span className="text-[#FC4C02]">Projects.</span>
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-neutral-400">
                        A selection of projects where I applied my skills in web
                        development, database management, API integration, and
                        practical software solutions.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid gap-7 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <article
                            key={project.title}
                            style={{
                                animationDelay: `${index * 180}ms`,
                            }}
                            className="group animate-fade-up overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 transition-all duration-300 hover:-translate-y-2 hover:border-[#FC4C02]/50 hover:shadow-[0_0_28px_rgba(252,76,2,0.10)]"
                        >
                            {/* Project Image */}
                            <div className="aspect-video overflow-hidden bg-neutral-800">
                                <img
                                    src={project.image}
                                    alt={`${project.title} screenshot`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>

                            {/* Project Content */}
                            <div className="p-6">
                                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#FC4C02]">
                                    {project.category}
                                </p>

                                <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-[#FC4C02]">
                                    {project.title}
                                </h3>

                                <p className="mt-3 min-h-24 text-sm leading-6 text-neutral-400">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1.5 text-xs text-neutral-300 transition-all duration-200 hover:border-[#FC4C02]/50 hover:bg-[#FC4C02]/10 hover:text-[#FC4C02]"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                {/* Project Links */}
                                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-neutral-800 pt-5">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-200 hover:text-[#FC4C02]"
                                    >
                                        <Code2 size={17} />
                                        Source Code
                                        <ArrowUpRight size={15} />
                                    </a>

                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-200 hover:text-[#FC4C02]"
                                        >
                                            <ExternalLink size={17} />
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
