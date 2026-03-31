import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { certificates } from "../data/certificates";

const stats = [
  { icon: "🏆", label: "Hackathons", value: 5 },
  { icon: "💻", label: "Projects Built", value: 10 },
  { icon: "📜", label: "Certifications", value: certificates.length },
  { icon: "🎓", label: "Current CGPA", value: 9.11, isFloat: true },
];

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export default function Certificates() {
  const sectionRef = useRef(null);
  const statsRef = useRef([]);
  const hasAnimated = useRef(false);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          anime({
            targets: sectionRef.current.querySelectorAll(".cert-animate"),
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 700,
            delay: anime.stagger(100),
            easing: "easeOutExpo",
          });

          statsRef.current.forEach((el, i) => {
            if (!el) return;
            const stat = stats[i];
            anime({
              targets: el,
              innerHTML: [0, stat.value],
              duration: 2000,
              delay: 500 + i * 150,
              easing: "easeOutExpo",
              round: stat.isFloat ? 10 : 1,
              update: () => {
                if (stat.isFloat) {
                  el.innerHTML = parseFloat(el.innerHTML).toFixed(2);
                } else {
                  el.innerHTML = Math.round(parseFloat(el.innerHTML));
                }
              },
            });
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCertClick = (cert) => {
    if (cert.type === "pdf") {
      window.open(cert.file, "_blank");
    } else {
      setSelectedCert(cert);
    }
  };

  return (
    <section id="certificates" ref={sectionRef} className="py-24 px-6 max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="cert-animate opacity-0 text-center mb-16">
        <span className="text-[#00d4ff] text-sm font-medium tracking-widest uppercase">
          My Achievements
        </span>
        <h2 className="font-heading font-bold text-4xl md:text-5xl mt-2">
          Certificates & <span className="text-[#00d4ff]">Achievements</span>
        </h2>
      </div>

      {/* Certificates grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="cert-animate opacity-0 glass p-6 group cursor-pointer transition-all duration-300 hover:border-[#00d4ff]/30"
            style={{ background: "rgba(255,255,255,0.03)" }}
            onClick={() => handleCertClick(cert)}
            onMouseEnter={(e) => {
              anime({ targets: e.currentTarget, translateY: -6, duration: 300, easing: "easeOutExpo" });
              e.currentTarget.style.boxShadow = "0 20px 40px #00d4ff15, 0 0 0 1px #00d4ff22";
            }}
            onMouseLeave={(e) => {
              anime({ targets: e.currentTarget, translateY: 0, duration: 300, easing: "easeOutExpo" });
              e.currentTarget.style.boxShadow = "";
            }}
          >
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
              style={{ background: "#00d4ff15", border: "1px solid #00d4ff33" }}
            >
              {cert.type === "pdf" ? "📄" : "🏅"}
            </div>

            {/* Name */}
            <h3 className="font-heading font-semibold text-white group-hover:text-[#00d4ff] transition-colors duration-200 mb-1">
              {cert.name}
            </h3>

            {/* Org */}
            <p className="text-white/40 text-sm mb-3">{cert.org}</p>

            {/* Date + View */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
              <span className="text-xs text-white/30 border border-white/10 px-2 py-1 rounded-full">
                {cert.date}
              </span>
              <span className="text-xs text-[#00d4ff]/60 group-hover:text-[#00d4ff] transition-colors">
                {cert.type === "pdf" ? "Open PDF →" : "View →"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Stats heading */}
      <div className="cert-animate opacity-0 text-center mb-10">
        <h3 className="font-heading font-semibold text-2xl text-white/80">
          By the <span className="text-[#00d4ff]">Numbers</span>
        </h3>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="cert-animate opacity-0 glass p-6 text-center transition-all duration-300 hover:border-[#00d4ff]/30"
            style={{ background: "rgba(255,255,255,0.03)" }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 30px #00d4ff15"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = ""; }}
          >
            <div className="text-3xl mb-3">{stat.icon}</div>
            <div className="font-heading font-bold text-3xl text-[#00d4ff] mb-1">
              <span ref={(el) => (statsRef.current[i] = el)}>0</span>
              {!stat.isFloat && <span>+</span>}
            </div>
            <div className="text-white/40 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Lightbox modal — only for images */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="glass w-full max-w-3xl relative"
            style={{ background: "#111118", boxShadow: "0 0 60px #00d4ff22" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 text-white/40 hover:text-white transition-colors"
              aria-label="Close"
            >
              <CloseIcon />
            </button>

            {/* Image */}
            <div className="w-full aspect-[4/3] overflow-hidden rounded-t-2xl bg-black">
              <img
                src={selectedCert.file}
                alt={selectedCert.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div
                className="w-full h-full items-center justify-center bg-[#111118] text-white/20 text-sm"
                style={{ display: "none" }}
              >
                Image not found
              </div>
            </div>

            {/* Info */}
            <div className="p-6">
              <h3 className="font-heading font-bold text-xl text-white mb-1">
                {selectedCert.name}
              </h3>
              <div className="flex items-center justify-between">
                <p className="text-white/40 text-sm">{selectedCert.org}</p>
                <span className="text-xs text-white/30 border border-white/10 px-2 py-1 rounded-full">
                  {selectedCert.date}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
