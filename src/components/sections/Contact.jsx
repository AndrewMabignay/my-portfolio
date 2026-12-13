import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState("idle");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (status === "sending") return;

        setStatus("sending");

        const toastId = toast.loading("Sending your message...");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name.trim(),
                    reply_to: formData.email.trim(),
                    subject: formData.subject.trim(),
                    message: formData.message.trim(),
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            );

            toast.success("Message sent successfully!", {
                id: toastId,
                description:
                    "Thank you for reaching out. I'll get back to you soon.",
            });

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            console.error("EmailJS sending failed:", {
                status: error.status,
                text: error.text,
                message: error.message,
            });

            toast.error("Failed to send your message.", {
                id: toastId,
                description: "Please try again later.",
            });
        } finally {
            setStatus("idle");
        }
    };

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

                {/* Contact Form */}
                <div className="mx-auto max-w-3xl animate-fade-up rounded-2xl border border-white/10 bg-[#111111] p-8 transition-all duration-300 hover:border-[#FC4C02]/30 hover:shadow-[0_0_32px_rgba(252,76,2,0.07)] md:p-10">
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

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="contact-name"
                                className="mb-2 block text-sm font-medium text-gray-300"
                            >
                                Your Name
                            </label>

                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                maxLength={100}
                                autoComplete="name"
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#FC4C02]"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="contact-email"
                                className="mb-2 block text-sm font-medium text-gray-300"
                            >
                                Email Address
                            </label>

                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                maxLength={254}
                                autoComplete="email"
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#FC4C02]"
                            />
                        </div>

                        {/* Subject */}
                        <div>
                            <label
                                htmlFor="contact-subject"
                                className="mb-2 block text-sm font-medium text-gray-300"
                            >
                                Subject
                            </label>

                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Project Inquiry"
                                maxLength={150}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#FC4C02]"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="contact-message"
                                className="mb-2 block text-sm font-medium text-gray-300"
                            >
                                Message
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here..."
                                rows={5}
                                maxLength={5000}
                                required
                                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#FC4C02]"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FC4C02] px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#e34402] hover:shadow-[0_0_24px_rgba(252,76,2,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FC4C02] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                        >
                            {status === "sending"
                                ? "Sending Message..."
                                : "Send Message"}

                            {status !== "sending" && <ArrowUpRight size={18} />}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
