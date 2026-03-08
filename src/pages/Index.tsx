import { motion } from "framer-motion";
import { Rocket, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import heroBg from "@/assets/hero-bg.jpg";
import tarunImg from "@/assets/tarun.jpg";

const Index = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>

        {/* Floating particles */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="floating-particle"
            style={{
              width: `${6 + i * 4}px`,
              height: `${6 + i * 4}px`,
              top: `${20 + i * 15}%`,
              left: `${10 + i * 18}%`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mb-4"
              >
                <Rocket size={18} className="text-primary" />
                <span className="text-sm font-display text-primary tracking-widest uppercase">
                  Young Scientist • Rocket Science Student
                </span>
              </motion.div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
                <span className="text-foreground">R. Tharun</span>
                <br />
                <span className="gradient-text">Kumar</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg mb-4 font-body leading-relaxed">
                BE.CSE (AI & ML) — Trained under Padma Shri Dr. A. Sivathanu Pillai. 
                Led India's first Femto Satellite program with 5 global recognitions 
                including Guinness World Records.
              </p>

              <blockquote className="border-l-2 border-primary/50 pl-4 mb-8">
                <p className="text-foreground/80 italic text-base">
                  "All birds find shelter during rain, but the Eagle avoids rain by 
                  flying above the clouds."
                </p>
                <cite className="text-sm text-primary mt-1 block not-italic">
                  — Dr. A.P.J. Abdul Kalam
                </cite>
              </blockquote>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="group glass-card hover-glow px-6 py-3 flex items-center gap-2 font-display text-sm font-medium text-primary border-primary/30 hover:border-primary/60 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/achievements"
                  className="glass-card hover-glow px-6 py-3 font-display text-sm font-medium text-foreground border-border/30 hover:border-primary/40 transition-all"
                >
                  View Achievements
                </Link>
              </div>
            </motion.div>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl animate-pulse-glow" />
                <img
                  src={tarunImg}
                  alt="TharunKumar R"
                  className="relative w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-2xl border-2 border-primary/20"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                />
                {/* Stats badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-4 -left-4 glass-card px-4 py-2 flex items-center gap-2"
                >
                  <Star size={16} className="text-accent fill-accent" />
                  <span className="text-xs font-display font-medium text-foreground">5 World Records</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -top-4 -right-4 glass-card px-4 py-2"
                >
                  <span className="text-xs font-display font-medium text-primary">🚀 ISRO Trained</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-5 h-8 border-2 border-primary/40 rounded-full flex justify-center pt-1"
            >
              <div className="w-1 h-2 bg-primary rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick highlights */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { num: "5+", label: "World Records", icon: "🏆" },
              { num: "4yr", label: "Rocket Tech Training", icon: "🚀" },
              { num: "1st", label: "India's Hybrid Rocket", icon: "🛰️" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass-card hover-glow p-6 text-center group cursor-default"
              >
                <span className="text-3xl mb-3 block">{stat.icon}</span>
                <p className="text-3xl font-display font-bold gradient-text mb-1">{stat.num}</p>
                <p className="text-sm text-muted-foreground font-display">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
