import { useEffect, useRef } from "react";
import anime from "animejs";
import { education } from "../data/education";

export default function Education() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Draw the timeline line
          anime({
            targets: lineRef.current,
            scaleY: [0, 1],
            duration: 1200,
            easing: "easeOutExpo",
          });

          // Stagger cards in
          anime({
            targets: sectionRef.current.querySelectorAll(".edu-card"),
            opacity: [0, 1],
            translateX: (el, i) => {
              const isLeft = i % 2 === 0;
              return [isLeft ? -60 : 60, 0];
            },
            duration: 800,
            delay: anime.stagger(200, { start: 400 }),
            easing: "easeOutExpo",
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="py-24 px-6 max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="text-center mb-16">
        <span className="text-[#00d4ff] text-sm font-medium tracking-widest uppercase">
          My Journey
        </span>
        <h2 className="font-heading font-bold text-4xl md:text-5xl mt-2">
          Edu<span className="text-[#00d4ff]">cation</span>
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Center vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block overflow-hidden">
          <div
            ref={lineRef}
            className="w-full h-full origin-top"
            style={{
              background: "linear-gradient(to bottom, #00d4ff, #7c3aed, #00d4ff)",
              boxShadow: "0 0 8px #00d4ff66",
              transform: "scaleY(0)",
            }}
          />
        </div>

        {/* Mobile left line */}
        <div
          className="absolute left-4 top-0 bottom-0 w-px md:hidden"
          style={{
            background: "linear-gradient(to bottom, #00d4ff, #7c3aed)",
            boxShadow: "0 0 8px #00d4ff44",
          }}
        />

        <div className="space-y-12">
          {education.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={item.id}
                className={`edu-card opacity-0 relative flex items-center gap-6 md:gap-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div
                  className={`w-full md:w-[45%] glass p-6 hover:border-[#00d4ff]/30 transition-all duration-300 group ml-10 md:ml-0 ${
                    isLeft ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  onMouseEnter={(e) => {
                    anime({
                      targets: e.currentTarget,
                      translateY: -6,
                      duration: 300,
                      easing: "easeOutExpo",
                    });
                  }}
                  onMouseLeave={(e) => {
                    anime({
                      targets: e.currentTarget,
                      translateY: 0,
                      duration: 300,
                      easing: "easeOutExpo",
                    });
                  }}
                >
                  {/* Icon + year row */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs text-white/40 font-medium border border-white/10 px-3 py-1 rounded-full">
                      {item.year}
                    </span>
                  </div>

                  {/* Institution */}
                  <h3 className="font-heading font-semibold text-lg text-white group-hover:text-[#00d4ff] transition-colors duration-200">
                    {item.institution}
                  </h3>

                  {/* Degree */}
                  <p className="text-white/50 text-sm mt-1 leading-relaxed">
                    {item.degree}
                  </p>

                  {/* Result badge */}
                  <div className="mt-4 inline-flex items-center gap-2">
                    <span
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border"
                      style={{
                        background: item.type === "cgpa" ? "#00d4ff15" : "#7c3aed15",
                        borderColor: item.type === "cgpa" ? "#00d4ff44" : "#7c3aed44",
                        color: item.type === "cgpa" ? "#00d4ff" : "#a78bfa",
                        boxShadow: item.type === "cgpa"
                          ? "0 0 10px #00d4ff22"
                          : "0 0 10px #7c3aed22",
                      }}
                    >
                      {item.type === "cgpa" ? "🎓" : "📊"} {item.result}
                    </span>
                  </div>
                </div>

                {/* Center dot — desktop */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-[#00d4ff] bg-[#0a0a0f]"
                    style={{ boxShadow: "0 0 12px #00d4ff" }}
                  />
                </div>

                {/* Left dot — mobile */}
                <div className="absolute left-4 -translate-x-1/2 flex md:hidden items-center justify-center top-8">
                  <div
                    className="w-3 h-3 rounded-full border-2 border-[#00d4ff] bg-[#0a0a0f]"
                    style={{ boxShadow: "0 0 8px #00d4ff" }}
                  />
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
