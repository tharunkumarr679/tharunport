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
          <div className="flex items-end justify-between gap-8">
            {/* Left: Name & Quote */}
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
                className="text-[8px] sm:text-[9px] font-sans tracking-[0.2em] uppercase text-foreground/40 mt-2"
              >
                Young Scientist &nbsp;·&nbsp; Rocket Science &nbsp;·&nbsp; AI Engineer
              </motion.p>

              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                className="mt-6 border-l-2 border-foreground/20 pl-4 max-w-md"
              >
                <p className="font-serif text-sm italic text-foreground/50 leading-relaxed">
                  "All birds find shelter during rain, but the Eagle avoids rain by flying above the clouds."
                </p>
                <cite className="block text-[9px] font-sans tracking-[0.2em] uppercase text-foreground/30 mt-2 not-italic">
                  — Dr. A.P.J. Abdul Kalam
                </cite>
              </motion.blockquote>
            </motion.div>

            {/* Right: Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="hidden sm:flex items-center gap-6"
            >
              {[
                { value: "6+", label: "World Records" },
                { value: "12+", label: "National Awards" },
                { value: "14+", label: "Projects" },
                { value: "84+", label: "Certifications" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.1 }}
                  className="text-center"
                >
                  <span className="block font-serif text-sm font-light text-foreground">{stat.value}</span>
                  <span className="text-[6px] font-sans tracking-[0.12em] uppercase text-foreground/40">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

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

          <div className="grid md:grid-cols-4 gap-px bg-border/30">
            {[
              {
                num: "06",
                title: "World Records",
                desc: "Guinness, World Book, Indian Book, Assist, Asian & World Union Book of Records",
              },
              {
                num: "12+",
                title: "National Awards",
                desc: "Young Scientist Awards by TNSF & Rotary Club, science exhibition prizes & honorary awards",
              },
              {
                num: "01",
                title: "India's First Hybrid Rocket",
                desc: "Built under ISRO Scientist training with 4 years of satellite & rocket science experience",
              },
              {
                num: "14+",
                title: "Projects Built",
                desc: "From AI-based SaaS apps to satellite monitoring systems, rocketry & green fuel technology",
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
