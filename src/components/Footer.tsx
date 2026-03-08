import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-portrait.jpg";

const stats = [
  { value: "5+", label: "World Records" },
  { value: "4+", label: "Years in Rocketry" },
  { value: "14+", label: "Projects" },
  { value: "10+", label: "Certifications" },
];

const Footer = () => (
  <footer className="relative overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt=""
        className="w-full h-full object-cover object-top opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/70" />
    </div>

    <div className="relative z-10 section-container py-20">
      {/* Name */}
      <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground tracking-tight mb-3">
        THARUNKUMAR <span className="text-foreground/50">R</span>
      </h2>

      {/* Tagline */}
      <p className="text-[9px] sm:text-[10px] font-sans tracking-[0.25em] uppercase text-foreground/35 mb-8">
        Young Scientist &nbsp;·&nbsp; Rocket Science &nbsp;·&nbsp; AI Engineer
      </p>

      {/* Quote */}
      <blockquote className="border-l-2 border-foreground/15 pl-4 max-w-md mb-14">
        <p className="font-serif text-sm italic text-foreground/40 leading-relaxed">
          "All birds find shelter during rain, but the Eagle avoids rain by flying above the clouds."
        </p>
        <cite className="block text-[9px] font-sans tracking-[0.2em] uppercase text-foreground/25 mt-2 not-italic">
          — Dr. A.P.J. Abdul Kalam
        </cite>
      </blockquote>

      {/* Stats */}
      <div className="flex items-center gap-10 sm:gap-14 mb-14">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <span className="block font-serif text-xl sm:text-2xl font-light text-foreground/80">
              {stat.value}
            </span>
            <span className="text-[7px] sm:text-[8px] font-sans tracking-[0.15em] uppercase text-foreground/30">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="pt-8 border-t border-border/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-sans tracking-[0.15em] text-muted-foreground/60">
          © 2025 THARUNKUMAR R — ALL RIGHTS RESERVED
        </p>
        <nav className="flex gap-6">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/achievements", label: "Achievements" },
            { to: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[9px] font-sans tracking-[0.15em] uppercase text-muted-foreground/50 hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
