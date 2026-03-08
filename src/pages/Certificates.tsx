import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const certificates = [
  {
    title: "Guinness World Records",
    category: "World Record",
    detail: "First Femto Satellite program — Space Zone India",
  },
  {
    title: "World Book of Records",
    category: "World Record",
    detail: "First Femto Satellite program recognition",
  },
  {
    title: "Indian Book of Records",
    category: "National Record",
    detail: "First Femto Satellite program achievement",
  },
  {
    title: "Assist World Records",
    category: "World Record",
    detail: "First Femto Satellite innovation",
  },
  {
    title: "Asian Book of Records",
    category: "Continental Record",
    detail: "First Femto Satellite — Asian recognition",
  },
  {
    title: "Young Scientist Award 2021",
    category: "Award",
    detail: "Tamil Nadu Science Forum — Science & Innovation",
  },
  {
    title: "Young Scientist Award 2022",
    category: "Award",
    detail: "Tamil Nadu Science Forum — Space Research",
  },
  {
    title: "Rotary Club Recognition",
    category: "Award",
    detail: "Young Scientist Award 2021 — Innovation",
  },
  {
    title: "World Union Book of Records",
    category: "World Record",
    detail: "India's first hybrid rocket — APJ Kalam Mission",
  },
  {
    title: "AICTE Recognition",
    category: "AI Project",
    detail: "Power Pulse project — Naan Mudhalvan & AICTE",
  },
];

const Certificates = () => (
  <PageLayout>
    {/* Page header */}
    <section className="pt-32 pb-20 border-b border-border/30">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-label">Recognition</span>
          <h1 className="section-title">
            Certificates & <em className="italic font-light">awards</em>
          </h1>
        </motion.div>
      </div>
    </section>

    {/* Certificate table */}
    <section className="py-16">
      <div className="section-container">
        {/* Table header */}
        <div className="hidden sm:flex gap-6 py-4 border-b border-border/40 text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
          <span className="w-12">#</span>
          <span className="flex-1">Certificate / Award</span>
          <span className="w-40">Category</span>
        </div>

        {/* Rows */}
        {certificates.map((cert, i) => (
          <AnimatedSection key={i} delay={i * 0.05}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-6 sm:py-5 border-b border-border/15 group hover:bg-secondary/20 transition-colors duration-500 sm:px-2">
              <span className="font-serif text-lg text-foreground/15 group-hover:text-foreground/40 transition-colors w-12 hidden sm:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-base sm:text-lg font-light text-foreground group-hover:text-foreground/80 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">{cert.detail}</p>
              </div>
              <span className="text-[11px] font-sans tracking-[0.15em] uppercase text-muted-foreground sm:w-40 sm:text-right">
                {cert.category}
              </span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    {/* Summary */}
    <section className="py-24 border-t border-border/30">
      <div className="section-container">
        <div className="grid sm:grid-cols-3 gap-px bg-border/30 max-w-3xl mx-auto">
          {[
            { num: "10+", label: "Certificates" },
            { num: "06", label: "World Records" },
            { num: "03", label: "National Awards" },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-background p-10 text-center elegant-card">
                <p className="font-serif text-5xl font-light text-foreground mb-2">{stat.num}</p>
                <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Certificates;
