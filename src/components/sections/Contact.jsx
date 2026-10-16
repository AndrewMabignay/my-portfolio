import { ArrowUpRight, Code2, Mail, MapPin } from "lucide-react";

const contactLinks = [
    {
        icon: Mail,
        title: "Email",
        value: "j.andrewmabignay@gmail.com",
        href: "mailto:j.andrewmabignay@gmail.com",
    },
    {
        icon: Code2,
        title: "GitHub",
        value: "AndrewMabignay",
        href: "https://github.com/AndrewMabignay",
    },
    {
        icon: MapPin,
        title: "Location",
        value: "Rizal, Philippines",
        href: null,
    },
];

export default function Contact() {
    return (
        <section
            id="contact"
            className="scroll-mt-24 bg-black px-6 py-24 text-white md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="animate-fade-up mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#FC4C02]">
                        Get In Touch
                    </p>

                    <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                        Let's Build Something{" "}
                        <span className="text-[#FC4C02]">Great.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-7 text-gray-400">
                        I'm open to discussing web development projects,
                        collaboration opportunities, and new ideas. Feel free to
                        reach out!
                    </p>
                </div>

                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Contact Information */}
                    <div className="space-y-4">
                        {contactLinks.map((item, index) => {
                            const Icon = item.icon;

                            const content = (
                                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FC4C02]/50 hover:bg-white/[0.06] hover:shadow-[0_0_24px_rgba(252,76,2,0.08)]">
                                    {/* Icon */}
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FC4C02]/10 text-[#FC4C02] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FC4C02]/20 group-hover:shadow-[0_0_18px_rgba(252,76,2,0.15)]">
                                        <Icon
                                            size={22}
                                            className="transition-transform duration-300 group-hover:rotate-6"
                                        />
                                    </div>

                                    {/* Details */}
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm text-gray-400 transition-colors duration-300 group-hover:text-[#FC4C02]">
                                            {item.title}
                                        </p>

                                        <p className="break-words font-medium text-white">
                                            {item.value}
                                        </p>
                                    </div>

                                    {/* External Link Icon */}
                                    {item.href && (
                                        <ArrowUpRight
                                            size={20}
                                            className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FC4C02]"
                                        />
                                    )}
                                </div>
                            );

                            return item.href ? (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    target={
                                        item.title === "GitHub"
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        item.title === "GitHub"
                                            ? "noreferrer"
                                            : undefined
                                    }
                                    style={{
                                        animationDelay: `${index * 150}ms`,
                                    }}
                                    className="group animate-fade-up block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC4C02]"
                                >
                                    {content}
                                </a>
                            ) : (
                                <div
                                    key={item.title}
                                    style={{
                                        animationDelay: `${index * 150}ms`,
                                    }}
                                    className="animate-fade-up"
                                >
                                    {content}
                                </div>
                            );
                        })}
                    </div>

                    {/* Call to Action */}
                    <div className="animate-fade-up flex flex-col justify-center rounded-2xl border border-white/10 bg-[#111111] p-8 transition-all duration-300 hover:border-[#FC4C02]/30 hover:shadow-[0_0_32px_rgba(252,76,2,0.07)] md:p-10">
                        {/* Mail Icon */}
                        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FC4C02] text-white transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-[0_0_24px_rgba(252,76,2,0.3)]">
                            <Mail size={26} />
                        </span>

                        <h3 className="text-2xl font-bold md:text-3xl">
                            Have a project in mind?
                        </h3>

                        <p className="mt-4 leading-7 text-gray-400">
                            Whether you need a website, a web application, or a
                            developer to collaborate with, let's talk about your
                            ideas.
                        </p>

                        {/* Email Button */}
                        <a
                            href="mailto:j.andrewmabignay@gmail.com"
                            className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#FC4C02] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e34402] hover:shadow-[0_0_24px_rgba(252,76,2,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC4C02]"
                        >
                            Send Me an Email
                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
