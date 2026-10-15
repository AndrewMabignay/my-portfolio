import { ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-black px-6 py-8 text-white md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
                {/* Logo */}
                <a
                    href="#home"
                    className="flex items-center gap-2 text-xl font-bold"
                >
                    <span className="text-[#FC4C02]">AM.</span>
                    <span>Portfolio</span>
                </a>

                {/* Copyright */}
                <p className="text-center text-sm text-gray-500">
                    © {currentYear} Andrew Mabignay. All rights reserved.
                </p>

                {/* Back to Top */}
                <a
                    href="#home"
                    aria-label="Back to top"
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-[#FC4C02] hover:text-[#FC4C02]"
                >
                    <Code2 size={16} />
                    Back to Top
                    <ArrowUp size={16} />
                </a>
            </div>
        </footer>
    );
}
