import { useEffect, useRef } from "react";
import anime from "animejs";
import { Phone, Mail } from "lucide-react";

// Inline SVGs matching Lucide's style exactly
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const socialLinks = [
  { icon: GithubIcon,   href: "https://github.com/shauryapanhale",      label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/shaurya-panhale-29958934a", label: "LinkedIn" },
  { icon: InstagramIcon,href: "https://instagram.com/shauryapanhale_3010",   label: "Instagram" },
  { icon: FacebookIcon, href: "https://www.facebook.com/profile.php?id=100092731795076",    label: "Facebook" },
  { icon: Phone,        href: "tel:+919136549202",                    label: "Phone" },
  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&to=panhaleshaurya@gmail.com", label: "Gmail" },
];

const roles = ["ML Engineer", "Full-Stack Developer", "AI Builder", "React Native Dev"];

export default function Hero() {
  const typewriterRef = useRef(null);
  const orbsRef = useRef([]);
  const heroRef = useRef(null);
  const roleIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);

  useEffect(() => {
    const el = typewriterRef.current;
    if (!el) return;
    const tick = () => {
      const currentRole = roles[roleIndex.current];
      if (isDeleting.current) {
        charIndex.current--;
        el.textContent = currentRole.slice(0, charIndex.current);
        if (charIndex.current === 0) {
          isDeleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % roles.length;
          setTimeout(tick, 400);
          return;
        }
        setTimeout(tick, 60);
      } else {
        charIndex.current++;
        el.textContent = currentRole.slice(0, charIndex.current);
        if (charIndex.current === currentRole.length) {
          isDeleting.current = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 100);
      }
    };
    tick();
  }, []);

  useEffect(() => {
    orbsRef.current.forEach((orb, i) => {
      if (!orb) return;
      anime({
        targets: orb,
        translateX: () => anime.random(-80, 80),
        translateY: () => anime.random(-80, 80),
        scale: [0.8, 1.2],
        opacity: [0.3, 0.7],
        duration: () => anime.random(4000, 8000),
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
        delay: i * 600,
      });
    });
  }, []);

  useEffect(() => {
    if (!heroRef.current) return;
    anime({
      targets: heroRef.current.querySelectorAll(".hero-animate"),
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 900,
      delay: anime.stagger(150, { start: 300 }),
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Floating orbs */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { size: 400, color: "#00d4ff", top: "10%",  left: "15%" },
          { size: 300, color: "#7c3aed", top: "60%",  left: "70%" },
          { size: 250, color: "#00d4ff", top: "75%",  left: "20%" },
          { size: 200, color: "#7c3aed", top: "20%",  left: "75%" },
          { size: 150, color: "#00d4ff", top: "45%",  left: "50%" },
        ].map((orb, i) => (
          <div
            key={i}
            ref={(el) => (orbsRef.current[i] = el)}
            className="absolute rounded-full"
            style={{
              width:  orb.size,
              height: orb.size,
              top:    orb.top,
              left:   orb.left,
              background: `radial-gradient(circle, ${orb.color}22 0%, transparent 70%)`,
              filter: "blur(40px)",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div ref={heroRef} className="relative z-10 text-center max-w-4xl mx-auto px-6">

        {/* Available badge */}
        <div className="hero-animate opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/5 text-[#00d4ff] text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="hero-animate opacity-0 font-heading font-bold text-5xl md:text-7xl leading-tight mb-4">
          Hi, I'm{" "}
          <span className="text-[#00d4ff]" style={{ textShadow: "0 0 40px #00d4ff66" }}>
            Shaurya Panhale
          </span>{" "}
        </h1>

        {/* Typewriter */}
        <div className="hero-animate opacity-0 font-heading text-2xl md:text-4xl font-semibold text-white/80 mb-4 h-12 flex items-center justify-center gap-2">
          <span className="text-[#7c3aed]">&lt;</span>
          <span ref={typewriterRef} className="text-white min-w-[2ch]" />
          <span
            className="w-0.5 h-8 bg-[#00d4ff] animate-blink inline-block"
            style={{ boxShadow: "0 0 8px #00d4ff" }}
          />
          <span className="text-[#7c3aed]">/&gt;</span>
        </div>

        {/* Tagline */}
        <p className="hero-animate opacity-0 text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-10">
          I build intelligent systems and beautiful products.
        </p>

        {/* CTA Buttons */}
        <div className="hero-animate opacity-0 flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00d4ff] text-black font-semibold hover:bg-[#00d4ff]/90 transition-all duration-200 hover:scale-105"
            style={{ boxShadow: "0 0 30px #00d4ff44" }}
          >
            ⬇ Download Resume
          </a>
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-semibold hover:border-[#7c3aed] hover:bg-[#7c3aed]/10 transition-all duration-200 hover:scale-105"
          >
            View My Work →
          </a>
        </div>

        {/* Social Icons */}
        <div className="hero-animate opacity-0 flex items-center justify-center gap-4 flex-wrap">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-[#00d4ff] hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 transition-all duration-200 hover:scale-110"
              onMouseEnter={(e) => {
                anime({
                  targets: e.currentTarget,
                  scale: [1, 1.2, 1.1],
                  duration: 400,
                  easing: "easeOutElastic(1, .5)",
                });
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="hero-animate opacity-0 mt-16 flex flex-col items-center gap-2 text-white/30 text-xs">
          <span>scroll down</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>

      </div>
    </section>
  );
}
