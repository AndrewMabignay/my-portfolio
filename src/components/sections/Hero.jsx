import { ArrowUpRight, Code2 } from "lucide-react";

const skills = ["Laravel", "PHP", "React", "TypeScript", "MySQL", "PostgreSQL"];

export default function Hero() {
    return (
        <section
            id="home"
            className="flex min-h-screen items-center bg-neutral-950 px-6 py-20 text-white animate-fade-in"
        >
            <div className="mx-auto w-full max-w-6xl">
                {/* Introduction */}
                <p className="animate-fade-up mb-6 text-sm font-medium tracking-wide text-neutral-400">
                    Full-Stack Web Developer · Computer Science Student
                </p>

                {/* Main Heading */}
                <h1 className="animate-fade-up animation-delay-200 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-8xl">
                    Building Web Apps
                    <br />
                    That Solve{" "}
                    <span className="text-[#FC4C02]">Real Problems.</span>
                </h1>

                {/* Description */}
                <p className="animate-fade-up animation-delay-400 mt-6 max-w-2xl text-base leading-7 text-neutral-400 sm:text-lg">
                    I'm a developer specializing in Laravel, PHP, React, and
                    TypeScript. I build practical web and mobile applications
                    with reliable backend systems, database integration, and
                    intuitive user interfaces.
                </p>

                {/* Buttons */}
                <div className="animate-fade-up animation-delay-600 mt-8 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#FC4C02] px-5 py-3 font-medium transition-all duration-300 hover:scale-105 hover:bg-[#e64500] hover:shadow-[0_0_24px_rgba(252,76,2,0.25)] active:scale-95"
                    >
                        View My Projects
                        <ArrowUpRight size={18} />
                    </a>

                    <a
                        href="https://github.com/AndrewMabignay"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 px-5 py-3 font-medium transition-all duration-300 hover:scale-105 hover:border-[#FC4C02] hover:bg-neutral-800 hover:text-[#FC4C02] active:scale-95"
                    >
                        <Code2 size={18} />
                        GitHub
                    </a>
                </div>

                {/* Technologies */}
                <div className="animate-fade-up animation-delay-600 mt-16 flex flex-wrap gap-x-10 gap-y-5 border-t border-neutral-800 pt-8">
                    {skills.map((skill, index) => (
                        <span
                            key={skill}
                            style={{
                                animationDelay: `${index * 150}ms`,
                            }}
                            className="animate-fade-up text-sm font-medium text-neutral-400 transition-colors duration-200 hover:text-[#FC4C02]"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
