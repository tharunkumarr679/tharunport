import { Linkedin, Instagram, Mail, Phone, ArrowUpRight } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/tharunkumar-r-743b62271/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/study_boy_tharun/", label: "Instagram" },
  { icon: Mail, href: "mailto:tharunramesh543@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+917708413624", label: "Call" },
];

const Footer = () => (
  <footer className="relative border-t border-border/20 overflow-hidden">
    {/* Background effects */}
    <div className="absolute inset-0 grid-bg opacity-30" />
    <div className="floating-orb w-96 h-96 -bottom-48 -right-48 opacity-30" />

    <div className="section-container relative py-16">
      <div className="grid md:grid-cols-3 gap-12 items-start">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center font-display font-black text-xs"
              style={{ background: "var(--gradient-primary)", color: "hsl(var(--primary-foreground))" }}
            >
              TK
            </div>
            <span className="font-display text-sm font-bold tracking-wider text-foreground">THARUNKUMAR R</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Young Scientist & Rocket Science Student pushing boundaries in aerospace and AI technology.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-xs tracking-[0.2em] text-primary mb-4 uppercase">Navigation</h4>
          <div className="grid grid-cols-2 gap-2">
            {["Home", "About", "Achievements", "Certificates"].map((link) => (
              <a
                key={link}
                href={`/${link === "Home" ? "" : link.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-1 group"
              >
                {link}
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-display text-xs tracking-[0.2em] text-primary mb-4 uppercase">Connect</h4>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-10 h-10 rounded-lg flex items-center justify-center border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                title={s.label}
              >
                <s.icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 pt-6 border-t border-border/20 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground font-display tracking-wider">
          © 2025 THARUNKUMAR R. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs text-muted-foreground">Available for collaboration</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
