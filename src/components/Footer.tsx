import { motion } from "framer-motion";
import { Linkedin, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.png";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/tharunkumar-r-743b62271/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/study_boy_tharun/?igsh=OGU0MmVlOWVjOQ%3D%3D#", label: "Instagram" },
  { icon: Mail, href: "mailto:tharunramesh543@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+917708413624", label: "Call" },
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/achievements", label: "Achievements" },
  { to: "/certificates", label: "Certificates" },
];

const Footer = () => (
  <footer className="border-t border-border/30">
    <div className="section-container py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logoImg} alt="TK Logo" className="w-10 h-10 rounded-lg object-cover" />
            <span className="font-sans text-sm font-semibold tracking-[0.1em] uppercase text-foreground">
              TharunKumar R
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
            Young Scientist & Rocket Science Student pushing boundaries in aerospace and AI technology.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-[10px] font-sans tracking-[0.2em] uppercase text-primary mb-5">
            Navigation
          </h4>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-xs text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-[10px] font-sans tracking-[0.2em] uppercase text-primary mb-5">
            Connect
          </h4>
          <div className="flex gap-3">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300"
                title={s.label}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <s.icon size={16} strokeWidth={1.5} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 pt-8 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-sans tracking-[0.15em] text-muted-foreground">
          © 2025 THARUNKUMAR R. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-muted-foreground">Available for collaboration</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
