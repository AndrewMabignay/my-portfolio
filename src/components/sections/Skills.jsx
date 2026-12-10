import {
    Code2,
    Globe,
    Database,
    Wrench,
    Smartphone,
    Server,
} from "lucide-react";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: Code2,
        skills: ["PHP", "JavaScript", "TypeScript", "Java", "C#"],
    },
    {
        title: "Frontend Development",
        icon: Globe,
        skills: [
            "React",
            "Vue.js",
            "Angular",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Pinia",
            "Vue Router",
        ],
    },
    {
        title: "Backend Development",
        icon: Server,
        skills: [
            "Laravel",
            "Livewire",
            "Node.js",
            "Express.js",
            "ASP.NET Core",
            "Flask",
            "REST APIs",
            "JWT Authentication",
        ],
    },
    {
        title: "Database Management",
        icon: Database,
        skills: [
            "MySQL",
            "PostgreSQL",
            "SQL Server",
            "Prisma ORM",
            "Database Design",
        ],
    },
    {
        title: "Mobile Development",
        icon: Smartphone,
        skills: ["Android Development", "MapLibre"],
    },
    {
        title: "Tools & Technologies",
        icon: Wrench,
        skills: [
            "Git",
            "GitHub",
            "Postman",
            "VS Code",
            "Android Studio",
            "Vite",
            "Docker",
            "Zod",
        ],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="scroll-mt-24 bg-neutral-950 px-6 py-24 text-white"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Heading */}
                <div className="animate-fade-up mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FC4C02]">
                        Technical Expertise
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                        My <span className="text-[#FC4C02]">Skills.</span>
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-neutral-400">
                        Technologies and tools I use to build web and mobile
                        applications, develop backend services, integrate APIs,
                        and manage relational databases.
                    </p>
                </div>

                {/* Skill Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <div
                                key={category.title}
                                style={{
                                    animationDelay: `${index * 120}ms`,
                                }}
                                className="group animate-fade-up rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FC4C02]/50 hover:shadow-[0_0_24px_rgba(252,76,2,0.08)]"
                            >
                                {/* Category Icon */}
                                <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-[#FC4C02]/10 text-[#FC4C02] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FC4C02] group-hover:text-white">
                                    <Icon size={24} />
                                </div>

                                {/* Category Title */}
                                <h3 className="mb-4 text-lg font-semibold transition-colors duration-300 group-hover:text-[#FC4C02]">
                                    {category.title}
                                </h3>

                                {/* Skill Badges */}
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FC4C02]/60 hover:bg-[#FC4C02]/10 hover:text-[#FC4C02]"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
