import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-portrait.jpg";
import tarunImg from "@/assets/tarun.jpg";

const Index = () => {
  return (
    <PageLayout>
      {/* ===== FULL-SCREEN HERO ===== */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {/* Background photo */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={heroImg}
            alt="TharunKumar R"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Content at bottom */}
        <div className="relative z-10 section-container w-full pb-20 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-foreground leading-none tracking-tight mb-3">
              THARUNKUMAR <span className="text-foreground/70">R</span>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-[10px] sm:text-xs font-sans tracking-[0.25em] uppercase text-foreground/50 mt-4"
            >
              Young Scientist &nbsp;·&nbsp; Rocket Science &nbsp;·&nbsp; AI Engineer
            </motion.p>

            {/* Stats below name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-wrap gap-6 mt-8"
            >
              {[
                { value: "5+", label: "World Records" },
                { value: "4+", label: "Years in Rocketry" },
                { value: "14+", label: "Projects" },
                { value: "10+", label: "Certifications" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.1 }}
                  className="text-center"
                >
                  <span className="block font-serif text-xl sm:text-2xl font-light text-foreground">{stat.value}</span>
                  <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.15em] uppercase text-foreground/40">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 right-6 sm:right-10 lg:right-16 flex flex-col items-center gap-2"
          >
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ArrowDown size={16} className="text-foreground/30" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS PREVIEW ===== */}
      <section className="py-24 border-t border-border/30">
        <div className="section-container">
          <AnimatedSection className="mb-16">
            <span className="section-label">Highlights</span>
            <h2 className="section-title">
              Notable <em className="italic font-light">achievements</em>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-px bg-border/30">
            {[
              {
                num: "05",
                title: "World Records",
                desc: "Guinness, World Book, Indian Book, Assist & Asian Book of Records",
              },
              {
                num: "01",
                title: "First in India",
                desc: "Developed India's first hybrid rocket under Dr. APJ Abdul Kalam SLV Mission",
              },
              {
                num: "04",
                title: "Years of Training",
                desc: "Rocket technology specialization under ISRO scientist Dr. A. Sivathanu Pillai",
              },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.12}>
                <div className="elegant-card p-8 sm:p-10 h-full bg-background">
                  <span className="font-serif text-3xl sm:text-4xl font-light text-foreground/15 block mb-4">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-lg font-light text-foreground mb-2">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center" delay={0.4}>
            <Link to="/achievements" className="btn-outline">
              All Achievements
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-24 border-t border-border/30">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="img-zoom">
                <img
                  src={tarunImg}
                  alt="TharunKumar R"
                  className="w-full max-w-md aspect-[3/4] object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <span className="section-label">About</span>
              <h2 className="section-title mb-6">
                Science meets <em className="italic font-light">innovation</em>
              </h2>
              <div className="divider mb-8" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                I completed a 4-year specialization in rocket technology and led India's first 
                Femto Satellite program earning five prestigious global recognitions. My work 
                spans AI projects like 'Power Pulse' recognized by AICTE, hybrid rocket 
                development, and full-stack engineering.
              </p>
              <blockquote className="border-l border-foreground/20 pl-6 mb-8">
                <p className="font-serif text-base italic text-foreground/70 leading-relaxed">
                  "All birds find shelter during rain, but the Eagle avoids rain by flying above the clouds."
                </p>
                <cite className="block text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mt-4 not-italic">
                  — Dr. A.P.J. Abdul Kalam
                </cite>
              </blockquote>
              <Link to="/about" className="btn-primary">
                Full Profile
                <ArrowRight size={14} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="py-28 border-t border-border/30">
        <div className="section-container text-center">
          <AnimatedSection>
            <span className="section-label">Contact</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-6">
              Let's <em className="italic">connect</em>
            </h2>
            <div className="divider mx-auto mb-10" />
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:tharunramesh543@gmail.com" className="btn-primary">
                Send Email
                <ArrowRight size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/tharunkumar-r-743b62271/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                LinkedIn
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
