import { Linkedin, Instagram, Mail, Phone } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/tharunkumar-r-743b62271/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/study_boy_tharun/", label: "Instagram" },
  { icon: Mail, href: "mailto:tharunramesh543@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+917708413624", label: "Call" },
];

const Footer = () => (
  <footer className="border-t border-border/40 bg-card/30 backdrop-blur-sm">
    <div className="section-container py-10">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <s.icon size={20} className="group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-sm font-display">{s.label}</span>
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          © 2025 TharunKumar R. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
