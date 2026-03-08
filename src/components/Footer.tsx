import { Linkedin, Instagram, Mail, Phone } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/tharunkumar-r-743b62271/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/study_boy_tharun/", label: "Instagram" },
  { icon: Mail, href: "mailto:tharunramesh543@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+917708413624", label: "Call" },
];

const Footer = () => (
  <footer className="border-t border-border/30">
    <div className="section-container py-16">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <div className="text-center md:text-left">
          <p className="font-serif text-2xl font-light text-foreground mb-1">TharunKumar R</p>
          <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
            Young Scientist & Innovator
          </p>
        </div>

        {/* Socials */}
        <div className="flex gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-500"
              title={s.label}
            >
              <s.icon size={18} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border/20 text-center">
        <p className="text-xs font-sans tracking-[0.15em] text-muted-foreground">
          © 2025 THARUNKUMAR R — ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
