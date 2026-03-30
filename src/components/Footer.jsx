import anime from "animejs";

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

const socialLinks = [
  { icon: GithubIcon,    href: "https://github.com/shauryapanhale",                        label: "GitHub" },
  { icon: LinkedinIcon,  href: "https://www.linkedin.com/in/shaurya-panhale-29958934a",    label: "LinkedIn" },
  { icon: InstagramIcon, href: "https://instagram.com/shauryapanhale_3010",                label: "Instagram" },
];

const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Education",    href: "#education" },
  { label: "Projects",     href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact",      href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <a href="#hero" className="font-heading font-bold text-xl text-[#00d4ff] tracking-wide">
              &lt;Shaurya /&gt;
            </a>
            <p className="text-white/30 text-sm mt-3 leading-relaxed max-w-xs">
              Building intelligent systems and beautiful products. Final year AI & DS student at MIT-WPU.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white/50 text-xs uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-[#00d4ff] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white/50 text-xs uppercase tracking-widest mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/40 transition-all duration-200 hover:scale-110"
                  onMouseEnter={(e) => {
                    anime({
                      targets: e.currentTarget,
                      scale: [1, 1.2, 1.1],
                      duration: 400,
                      easing: "easeOutElastic(1, .5)",
                    });
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>

            <div className="mt-4 space-y-1">
              <p className="text-white/30 text-sm">panhaleshaurya@gmail.com</p>
              <p className="text-white/30 text-sm">+91 91365 49202</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-sm">
            © 2026 Shaurya Panhale. Built with ❤️
          </p>
          <p className="text-white/10 text-xs">
            Designed & Developed by Shaurya Panhale
          </p>
        </div>
      </div>
    </footer>
  );
}
