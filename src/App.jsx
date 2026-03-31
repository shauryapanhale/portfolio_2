import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import anime from "animejs";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    anime({
      targets: "#back-to-top",
      scale: [1, 1.3, 1],
      duration: 400,
      easing: "easeOutElastic(1, .5)",
    });
  };

  return (
    <div className="min-h-screen" style={{ background: "transparent" }}>
      <Cursor />
      <ParticleBackground />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#111118",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <Hero />
        <About />
        <Education />
        <Projects />
        <Certificates />
        <Contact />
        <Footer />
      </div>

      {showTop && (
        <button
          id="back-to-top"
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-xl bg-[#00d4ff] text-black flex items-center justify-center text-xl font-bold z-40 hover:scale-110 transition-all duration-200"
          style={{ boxShadow: "0 0 30px #00d4ff55" }}
          aria-label="Back to top"
        >
          🚀
        </button>
      )}
    </div>
  );
}