import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavigation = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
                {/* Logo */}
                <button
                    type="button"
                    onClick={() => handleNavigation("home")}
                    className="text-2xl font-bold tracking-tight text-white"
                    aria-label="Go to Home"
                >
                    AM<span className="text-[#FC4C02]">.</span>
                </button>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            type="button"
                            onClick={() => handleNavigation(link.id)}
                            className="text-sm font-medium text-neutral-400 transition-colors duration-300 hover:text-[#FC4C02]"
                        >
                            {link.name}
                        </button>
                    ))}
                </div>

                {/* Contact Button */}
                <button
                    type="button"
                    onClick={() => handleNavigation("contact")}
                    className="hidden rounded-lg bg-[#FC4C02] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e64500] hover:shadow-[0_0_20px_rgba(252,76,2,0.2)] md:block"
                >
                    Let's Talk
                </button>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="text-white transition-colors duration-300 hover:text-[#FC4C02] md:hidden"
                    aria-label={
                        isOpen
                            ? "Close navigation menu"
                            : "Open navigation menu"
                    }
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-neutral-800 bg-neutral-950 px-6 py-4 md:hidden"
                >
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            type="button"
                            onClick={() => handleNavigation(link.id)}
                            className="block w-full py-3 text-left text-sm font-medium text-neutral-400 transition-colors duration-300 hover:text-[#FC4C02]"
                        >
                            {link.name}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
}
