import "./App.css";
import { useEffect } from "react";
import { Toaster } from "sonner";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

export default function App() {
    useEffect(() => {
        const elements = document.querySelectorAll(".animate-fade-up");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.25,
                rootMargin: "0px 0px -40px 0px",
            },
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <Toaster
                position="bottom-right"
                richColors
                closeButton
                duration={4000}
                theme="dark"
                toastOptions={{
                    classNames: {
                        toast: "portfolio-toast",
                        title: "portfolio-toast-title",
                        description: "portfolio-toast-description",
                        closeButton: "portfolio-toast-close",
                        success: "portfolio-toast-success",
                        error: "portfolio-toast-error",
                        loading: "portfolio-toast-loading",
                    },
                }}
            />

            <Navbar />

            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
            </main>

            <Footer />
        </>
    );
}
