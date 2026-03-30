import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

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

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const hasAnimated = useRef(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", subject: "", message: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          anime({
            targets: sectionRef.current.querySelectorAll(".contact-animate"),
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 700,
            delay: anime.stagger(100),
            easing: "easeOutExpo",
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent! I'll get back to you soon 🚀");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) => `
    w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm
    placeholder-white/20 outline-none transition-all duration-200
    focus:bg-white/8
    ${errors[field]
      ? "border-red-500/50 focus:border-red-500"
      : "border-white/10 focus:border-[#00d4ff]/50"
    }
  `;

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="contact-animate opacity-0 text-center mb-16">
        <span className="text-[#00d4ff] text-sm font-medium tracking-widest uppercase">
          Get In Touch
        </span>
        <h2 className="font-heading font-bold text-4xl md:text-5xl mt-2">
          Let's Build Something <span className="text-[#00d4ff]">Together</span>
        </h2>
        <p className="text-white/40 mt-3 max-w-md mx-auto">
          Have a project in mind or just want to say hi? My inbox is always open.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Left — Contact form */}
        <div className="contact-animate opacity-0">
          <div
            className="glass p-8 h-full"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <h3 className="font-heading font-semibold text-xl text-white mb-6">
              Send a Message 💬
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass("name")}
                  style={!errors.name ? {} : {}}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass("email")}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass("subject")}
                />
                {errors.subject && (
                  <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass("message")} resize-none`}
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#00d4ff] text-black font-semibold text-sm hover:bg-[#00d4ff]/90 transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ boxShadow: "0 0 30px #00d4ff33" }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Message 🚀"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right — Calendly + Contact info */}
        <div className="contact-animate opacity-0 flex flex-col gap-6">

          {/* Calendly card */}
          <div
            className="glass p-8"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <div className="text-3xl mb-3">📅</div>
            <h3 className="font-heading font-semibold text-xl text-white mb-2">
              Schedule a Google Meet
            </h3>
            <p className="text-white/40 text-sm mb-6">
              Pick a slot and let's connect over Google Meet. I'll send you the link right away.
            </p>
            <a
              href="https://calendly.com/shauryapanhale"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#7c3aed]/40 text-[#a78bfa] font-semibold text-sm hover:bg-[#7c3aed]/10 hover:border-[#7c3aed] transition-all duration-200 hover:scale-[1.02]"
              style={{ boxShadow: "0 0 20px #7c3aed22" }}
            >
              Open Calendly →
            </a>
          </div>

          {/* Contact info strip */}
          <div
            className="glass p-8"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <h3 className="font-heading font-semibold text-lg text-white mb-5">
              Find Me On
            </h3>
            <div className="space-y-4">
              {[
                {
                  icon: "📧",
                  label: "Email",
                  value: "panhaleshaurya@gmail.com",
                  href: "https://mail.google.com/mail/?view=cm&to=panhaleshaurya@gmail.com",
                },
                {
                  icon: "📱",
                  label: "Phone",
                  value: "+91 91365 49202",
                  href: "tel:+919136549202",
                },
                {
                  icon: <GithubIcon />,
                  label: "GitHub",
                  value: "github.com/shauryapanhale",
                  href: "https://github.com/shauryapanhale",
                },
                {
                  icon: <LinkedinIcon />,
                  label: "LinkedIn",
                  value: "linkedin.com/in/shaurya-panhale",
                  href: "https://www.linkedin.com/in/shaurya-panhale-29958934a",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 transition-all duration-200 group-hover:scale-110"
                    style={{
                      background: "#00d4ff10",
                      border: "1px solid #00d4ff22",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/30 text-xs">{item.label}</div>
                    <div className="text-white/70 text-sm group-hover:text-[#00d4ff] transition-colors duration-200">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
