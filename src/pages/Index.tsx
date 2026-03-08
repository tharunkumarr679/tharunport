import { motion } from "framer-motion";
import { Rocket, ArrowRight, ArrowDown, Zap, Award, Cpu } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import heroBg from "@/assets/hero-bg2.jpg";
import tarunImg from "@/assets/tarun.jpg";

const Index = () => {
  return (
    <PageLayout>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute inset-0 grid-bg" />
        </div>

        {/* Scan line effect */}
        <div className="scan-line" />

        {/* Floating orbs */}
        <div className="floating-orb w-[500px] h-[500px] top-20 -right-40" />
        <div className="floating-orb w-[300px] h-[300px] bottom-40 -left-20" style={{ animationDelay: "3s" }} />

        <div className="section-container relative z-10 py-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Text content - takes 7 cols */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="lg:col-span-7"
            >
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <span className="hero-badge">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Young Scientist • Rocket Science Student
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mb-6"
              >
                <span className="block font-heading text-2xl sm:text-3xl font-light text-muted-foreground tracking-wide mb-2">
                  Hello, I'm
                </span>
                <span className="block font-display text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none">
                  <span className="text-foreground">R. THARUN</span>
                  <br />
                  <span className="gradient-text">KUMAR</span>
                </span>
              </motion.h1>

              {/* Title line */}
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "100px" }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="glow-line mb-6"
              />

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-base sm:text-lg text-muted-foreground max-w-xl mb-6 font-body leading-relaxed"
              >
                <span className="text-foreground font-medium">BE.CSE (AI & ML)</span> — Trained under 
                Padma Shri Dr. A. Sivathanu Pillai. Led India's first Femto Satellite program earning 
                <span className="text-primary font-medium"> 5 world records</span> including Guinness.
              </motion.p>

              {/* Quote */}
              <motion.blockquote
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="relative pl-5 mb-10 max-w-lg"
              >
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full" style={{ background: "var(--gradient-primary)" }} />
                <p className="text-sm text-foreground/70 italic leading-relaxed">
                  "All birds find shelter during rain, but the Eagle avoids rain by flying above the clouds."
                </p>
                <cite className="text-xs text-primary mt-2 block not-italic font-display tracking-wider">
                  — DR. A.P.J. ABDUL KALAM
                </cite>
              </motion.blockquote>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/about" className="cta-button">
                  Explore My Journey
                  <ArrowRight size={16} />
                </Link>
                <Link to="/achievements" className="ghost-button">
                  View Achievements
                </Link>
              </motion.div>
            </motion.div>

            {/* Photo - takes 5 cols */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative">
                {/* Glow behind */}
                <div className="absolute -inset-8 rounded-3xl opacity-40" style={{ background: "radial-gradient(circle, hsl(200 100% 50% / 0.2), transparent 70%)" }} />
                
                {/* Main image */}
                <div className="relative">
                  <img
                    src={tarunImg}
                    alt="TharunKumar R"
                    className="w-64 h-80 sm:w-72 sm:h-96 object-cover rounded-2xl"
                    style={{ boxShadow: "var(--shadow-glow-strong)" }}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(to top, hsl(225 25% 4% / 0.6) 0%, transparent 40%)" }} />
                  {/* Border effect */}
                  <div className="absolute inset-0 rounded-2xl border border-primary/20" />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50 rounded-tl-2xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50 rounded-br-2xl" />
                </div>

                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 }}
                  className="absolute -left-6 bottom-16 premium-card px-4 py-3 flex items-center gap-3"
                >
                  <Award size={18} className="text-primary" />
                  <div>
                    <p className="font-display text-xs font-bold text-foreground">5 WORLD</p>
                    <p className="font-display text-[10px] text-primary tracking-wider">RECORDS</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5 }}
                  className="absolute -right-6 top-16 premium-card px-4 py-3 flex items-center gap-3"
                >
                  <Rocket size={18} className="text-accent" />
                  <div>
                    <p className="font-display text-xs font-bold text-foreground">ISRO</p>
                    <p className="font-display text-[10px] text-accent tracking-wider">TRAINED</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <span className="font-display text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Scroll</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ArrowDown size={16} className="text-primary/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="section-container relative">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">By the Numbers</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3">
              Impact & Recognition
            </h2>
            <div className="glow-line w-16 mx-auto mt-4" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: "5+", label: "World Records", sub: "Guinness, Asian & more", icon: Award },
              { num: "4yr", label: "Rocket Training", sub: "Under ISRO scientists", icon: Rocket },
              { num: "1st", label: "Hybrid Rocket", sub: "In India — APJ Kalam Mission", icon: Zap },
              { num: "AI", label: "Projects", sub: "Power Pulse & more", icon: Cpu },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="premium-card p-8 text-center group"
              >
                <div className="w-12 h-12 rounded-xl mx-auto mb-5 flex items-center justify-center border border-primary/20 bg-primary/5 group-hover:bg-primary/10 transition-all duration-500">
                  <stat.icon size={22} className="text-primary" />
                </div>
                <p className="stat-number text-4xl sm:text-5xl mb-2">{stat.num}</p>
                <p className="font-display text-sm font-semibold text-foreground tracking-wider mb-1">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERTISE PREVIEW ===== */}
      <section className="relative py-24 overflow-hidden">
        <div className="floating-orb w-[400px] h-[400px] top-0 right-0 opacity-20" />
        <div className="section-container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">What I Do</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6">
                Bridging <span className="gradient-text">Space</span> & <span className="gradient-text">AI</span>
              </h2>
              <div className="glow-line w-16 mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-8">
                Combining expertise in rocket technology with cutting-edge AI and Machine Learning 
                to create impactful solutions for the future of space exploration and advanced computing.
              </p>
              <Link to="/about" className="ghost-button">
                Full Profile
                <ArrowRight size={14} />
              </Link>
            </motion.div>

            <div className="space-y-4">
              {[
                { title: "Rocket Science & Space Tech", pct: 95, color: "hsl(200 100% 50%)" },
                { title: "Artificial Intelligence & ML", pct: 88, color: "hsl(180 100% 45%)" },
                { title: "Full-Stack Development", pct: 82, color: "hsl(210 100% 60%)" },
                { title: "Research & Innovation", pct: 92, color: "hsl(190 100% 50%)" },
              ].map((skill, i) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="premium-card p-5"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-display text-xs tracking-wider text-foreground">{skill.title}</span>
                    <span className="font-display text-xs text-primary">{skill.pct}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${skill.color}, transparent)` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-card p-12 sm:p-16 text-center relative overflow-hidden"
          >
            <div className="floating-orb w-[300px] h-[300px] -top-40 -left-40 opacity-40" />
            <div className="floating-orb w-[200px] h-[200px] -bottom-20 -right-20 opacity-30" style={{ animationDelay: "4s" }} />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-foreground mb-4">
                Ready to <span className="gradient-text">Collaborate?</span>
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                Let's build the future of space technology and AI together.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="mailto:tharunramesh543@gmail.com" className="cta-button">
                  Get in Touch
                  <ArrowRight size={16} />
                </a>
                <a href="https://www.linkedin.com/in/tharunkumar-r-743b62271/" target="_blank" rel="noopener noreferrer" className="ghost-button">
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
