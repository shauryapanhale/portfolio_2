import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { projects, categories } from "../data/projects";

const tagColors = [
  { bg: "#00d4ff15", border: "#00d4ff44", text: "#00d4ff" },
  { bg: "#7c3aed15", border: "#7c3aed44", text: "#a78bfa" },
  { bg: "#3ecf8e15", border: "#3ecf8e44", text: "#3ecf8e" },
  { bg: "#ff990015", border: "#ff990044", text: "#ff9900" },
  { bg: "#f7df1e15", border: "#f7df1e44", text: "#f7df1e" },
];

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const categoryColors = {
  "ML/AI":           { bg: "#7c3aed15", border: "#7c3aed44", text: "#a78bfa" },
  "Full-Stack":      { bg: "#00d4ff15", border: "#00d4ff44", text: "#00d4ff" },
  "Mobile":          { bg: "#3ecf8e15", border: "#3ecf8e44", text: "#3ecf8e" },
  "Computer Vision": { bg: "#ff990015", border: "#ff990044", text: "#ff9900" },
};

export default function Projects() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const hasAnimated = useRef(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          anime({
            targets: sectionRef.current.querySelectorAll(".proj-animate"),
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 700,
            delay: anime.stagger(80),
            easing: "easeOutExpo",
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    anime({
      targets: gridRef.current.querySelectorAll(".project-card"),
      opacity: [0, 1],
      scale: [0.95, 1],
      duration: 400,
      delay: anime.stagger(60),
      easing: "easeOutExpo",
    });
  }, [activeFilter]);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="proj-animate opacity-0 text-center mb-6">
        <span className="text-[#00d4ff] text-sm font-medium tracking-widest uppercase">
          What I've Built
        </span>
        <h2 className="font-heading font-bold text-4xl md:text-5xl mt-2">
          My <span className="text-[#00d4ff]">Projects</span>
        </h2>
        <p className="text-white/40 mt-2">10 production-ready builds</p>
      </div>

      {/* Filter pills */}
      <div className="proj-animate opacity-0 flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 hover:scale-105 ${
              activeFilter === cat
                ? "bg-[#00d4ff] text-black border-[#00d4ff]"
                : "bg-white/5 text-white/60 border-white/10 hover:border-[#00d4ff]/40 hover:text-white"
            }`}
            style={activeFilter === cat ? { boxShadow: "0 0 20px #00d4ff44" } : {}}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const catColor = categoryColors[project.category] || categoryColors["ML/AI"];
          return (
            <div
              key={project.id}
              className="project-card glass p-6 cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:border-[#00d4ff]/30"
              style={{ background: "rgba(255,255,255,0.03)" }}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={(e) => {
                anime({ targets: e.currentTarget, translateY: -8, duration: 300, easing: "easeOutExpo" });
                e.currentTarget.style.boxShadow = "0 20px 40px #00d4ff15, 0 0 0 1px #00d4ff22";
              }}
              onMouseLeave={(e) => {
                anime({ targets: e.currentTarget, translateY: 0, duration: 300, easing: "easeOutExpo" });
                e.currentTarget.style.boxShadow = "";
              }}
            >
              {/* Card content */}
              <div>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading font-semibold text-lg text-white group-hover:text-[#00d4ff] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full border ml-2 shrink-0"
                    style={{
                      background: catColor.bg,
                      borderColor: catColor.border,
                      color: catColor.text,
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <p className="text-white/50 text-sm leading-relaxed line-clamp-2 mb-4">
                  {project.shortDesc}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => {
                    const color = tagColors[i % tagColors.length];
                    return (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md border"
                        style={{
                          background: color.bg,
                          borderColor: color.border,
                          color: color.text,
                        }}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Bottom */}
              <div className="flex items-center mt-4 pt-4 border-t border-white/5">
                <span className="text-xs text-white/20 group-hover:text-[#00d4ff]/50 transition-colors">
                  Click for details →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 relative"
            style={{ background: "#111118", boxShadow: "0 0 60px #00d4ff22" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              aria-label="Close"
            >
              <CloseIcon />
            </button>

            {/* Category badge */}
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border mb-4 inline-block"
              style={{
                background: categoryColors[selectedProject.category]?.bg,
                borderColor: categoryColors[selectedProject.category]?.border,
                color: categoryColors[selectedProject.category]?.text,
              }}
            >
              {selectedProject.category}
            </span>

            {/* Title */}
            <h3 className="font-heading font-bold text-3xl text-white mb-3">
              {selectedProject.title}
            </h3>

            {/* Description */}
            <p className="text-white/60 leading-relaxed mb-6">
              {selectedProject.longDesc}
            </p>

            {/* Tech stack */}
            <div>
              <h4 className="text-white/40 text-xs uppercase tracking-widest mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, i) => {
                  const color = tagColors[i % tagColors.length];
                  return (
                    <span
                      key={tag}
                      className="text-sm px-3 py-1.5 rounded-lg border"
                      style={{
                        background: color.bg,
                        borderColor: color.border,
                        color: color.text,
                      }}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
