import { useEffect, useRef } from "react";
import anime from "animejs";

const skills = [
  "Python", "JavaScript", "TypeScript", "React Native",
  "FastAPI", "XGBoost", "TensorFlow", "Docker",
  "AWS EC2", "Supabase", "Git", "SQL", "YOLO", "OpenCV",
];

const skillColors = {
  Python:        { bg: "#3776ab22", border: "#3776ab66", text: "#3776ab" },
  JavaScript:    { bg: "#f7df1e22", border: "#f7df1e66", text: "#f7df1e" },
  TypeScript:    { bg: "#3178c622", border: "#3178c666", text: "#3178c6" },
  "React Native":{ bg: "#61dafb22", border: "#61dafb66", text: "#61dafb" },
  FastAPI:       { bg: "#00d4ff22", border: "#00d4ff66", text: "#00d4ff" },
  XGBoost:       { bg: "#7c3aed22", border: "#7c3aed66", text: "#a78bfa" },
  TensorFlow:    { bg: "#ff6f0022", border: "#ff6f0066", text: "#ff6f00" },
  Docker:        { bg: "#2496ed22", border: "#2496ed66", text: "#2496ed" },
  "AWS EC2":     { bg: "#ff990022", border: "#ff990066", text: "#ff9900" },
  Supabase:      { bg: "#3ecf8e22", border: "#3ecf8e66", text: "#3ecf8e" },
  Git:           { bg: "#f0502722", border: "#f0502766", text: "#f05027" },
  SQL:           { bg: "#00758f22", border: "#00758f66", text: "#00758f" },
  YOLO:          { bg: "#7c3aed22", border: "#7c3aed66", text: "#a78bfa" },
  OpenCV:        { bg: "#5c3ee822", border: "#5c3ee866", text: "#5c3ee8" },
};

export default function About() {
  const sectionRef = useRef(null);
  const cgpaRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Animate section content
          anime({
            targets: sectionRef.current.querySelectorAll(".about-animate"),
            opacity: [0, 1],
            translateY: [40, 0],
            duration: 800,
            delay: anime.stagger(120),
            easing: "easeOutExpo",
          });

          // CGPA count-up
          anime({
            targets: cgpaRef.current,
            innerHTML: [0, 9.11],
            duration: 2000,
            delay: 600,
            easing: "easeOutExpo",
            update: function (anim) {
              cgpaRef.current.innerHTML =
                parseFloat(cgpaRef.current.innerHTML).toFixed(2);
            },
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="about-animate opacity-0 text-center mb-16">
        <span className="text-[#00d4ff] text-sm font-medium tracking-widest uppercase">
          Who I Am
        </span>
        <h2 className="font-heading font-bold text-4xl md:text-5xl mt-2">
          About <span className="text-[#00d4ff]">Me</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* Left — Photo card */}
        <div className="about-animate opacity-0 flex justify-center">
          <div className="relative">
            {/* Rotating neon ring */}
            {/* Photo container */}
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-[#00d4ff]/30"
              style={{ boxShadow: "0 0 40px #00d4ff33, 0 0 80px #7c3aed22" }}
            >
              {/* Replace src with your actual photo */}
              <img
                src="/photo.jpg"
                alt="Shaurya Panhale"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback if no photo */}
              <div
                className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-[#00d4ff]/20 to-[#7c3aed]/20 font-heading font-bold text-6xl text-[#00d4ff]"
              >
                SP
              </div>
            </div>

            {/* Floating CGPA badge */}
            <div
              className="absolute -bottom-4 -right-4 px-4 py-3 rounded-xl border border-[#00d4ff]/30 bg-[#0a0a0f]"
              style={{ boxShadow: "0 0 20px #00d4ff33" }}
            >
              <div className="text-xs text-white/50 mb-1">Current CGPA</div>
              <div className="font-heading font-bold text-2xl text-[#00d4ff]">
                <span ref={cgpaRef}>0.00</span>
              </div>
            </div>

            {/* Currently building badge */}
            <div
              className="absolute -top-4 -left-4 flex items-center gap-2 px-3 py-2 rounded-xl border border-[#7c3aed]/40 bg-[#0a0a0f] text-xs font-medium text-[#a78bfa]"
              style={{ boxShadow: "0 0 15px #7c3aed33" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#7c3aed] animate-pulse" />
              Currently Building 🔨
            </div>
          </div>
        </div>

        {/* Right — Bio + Skills */}
        <div className="space-y-6">

          {/* Bio */}
          <div className="about-animate opacity-0">
            <h3 className="font-heading font-semibold text-2xl mb-3">
              Hey there! I'm{" "}
              <span className="text-[#00d4ff]">Shaurya Panhale</span> 👋
            </h3>
            <p className="text-white/60 leading-relaxed">
              A final-year B.Tech student in AI & Data Science at MIT-WPU, Pune,
              passionate about building intelligent systems that solve real-world problems.
              I love working at the intersection of machine learning and full-stack development —
              from training XGBoost models to shipping React Native apps.
            </p>
            <p className="text-white/60 leading-relaxed mt-3">
              When I'm not coding, I'm exploring new AI research, participating in hackathons,
              or designing systems that are both smart and beautiful. I believe great software
              is equal parts logic and craft.
            </p>
          </div>

          {/* Stats row */}
          <div className="about-animate opacity-0 grid grid-cols-3 gap-4">
            {[
              { label: "Projects Built", value: "9+" },
              { label: "Hackathons", value: "5+" },
              { label: "Certifications", value: "10+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass p-4 text-center hover:border-[#00d4ff]/30 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="font-heading font-bold text-2xl text-[#00d4ff]">
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="about-animate opacity-0">
            <h4 className="text-white/50 text-sm font-medium mb-3 uppercase tracking-widest">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => {
                const color = skillColors[skill];
                return (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 hover:scale-105 cursor-default"
                    style={{
                      background: color.bg,
                      borderColor: color.border,
                      color: color.text,
                    }}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
