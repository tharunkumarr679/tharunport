import { motion } from "framer-motion";
import { Award, Trophy, Star, Rocket, Globe2, BookOpen } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const certGroups = [
  {
    title: "Femto Satellite — 5 World Records",
    description:
      "Guinness World Records, World Book of Records, Indian Book of Records, Assist World Records, and Asian Book of Records for our first Femto Satellite program.",
    icon: Trophy,
    featured: true,
    records: ["Guinness World Records", "World Book of Records", "Indian Book of Records", "Assist World Records", "Asian Book of Records"],
  },
  {
    title: "Young Scientist Award — Tamil Nadu Science Forum",
    description:
      "Honored in 2021 and 2022 for innovative contributions to science, technology, and space research. Recognized for pioneering projects in rocketry and satellite technology.",
    icon: Star,
    featured: false,
  },
  {
    title: "Young Scientist Award — Rotary Club 2021",
    description:
      "Recognized for dedication to science and innovation, advancing rocket science, satellite technology, and inspiring young minds to pursue scientific research.",
    icon: Award,
    featured: false,
  },
  {
    title: "Balloon Satellite Launch — Rameshwaram",
    description:
      "First balloon satellite launched under guidance of ISRO scientist Dr. Mayilsamy Annadurai and Padma Shri, Padma Bhushan awardee Dr. A. Sivathanu Pillai.",
    icon: Rocket,
    featured: false,
  },
  {
    title: "Hybrid Rocket — World Union Book of Records",
    description:
      "Historic launch of our first hybrid rocket. Demonstrated innovative engineering and sustainable fuel technology, internationally recognized by World Union Book of Records.",
    icon: Globe2,
    featured: true,
  },
];

const Certificates = () => (
  <PageLayout>
    {/* Hero banner */}
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="floating-orb w-[400px] h-[400px] -top-40 -right-40 opacity-30" />
      <div className="section-container relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">Recognition</span>
          <h1 className="font-heading text-5xl sm:text-7xl font-bold text-foreground mt-3">
            Certificates & <span className="gradient-text">Awards</span>
          </h1>
          <div className="glow-line w-20 mt-4 mb-6" />
          <p className="text-muted-foreground max-w-xl text-lg">
            Recognitions from prestigious global and national organizations.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Certificates list */}
    <section className="py-16">
      <div className="section-container max-w-4xl">
        <div className="space-y-6">
          {certGroups.map((cert, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className={`premium-card p-8 sm:p-10 group ${cert.featured ? "border-primary/20" : ""}`}>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center border border-primary/20 bg-primary/5 group-hover:bg-primary/10 transition-all duration-500">
                    <cert.icon size={26} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-3">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                        {cert.title}
                      </h3>
                      {cert.featured && (
                        <span className="font-display text-[10px] tracking-[0.15em] text-primary bg-primary/8 border border-primary/15 px-3 py-0.5 rounded-full uppercase">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {cert.description}
                    </p>
                    {cert.records && (
                      <div className="flex flex-wrap gap-2">
                        {cert.records.map((record) => (
                          <span
                            key={record}
                            className="text-[11px] font-display tracking-wider text-foreground/70 bg-secondary/50 border border-border/30 px-3 py-1 rounded-lg"
                          >
                            {record}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Summary */}
    <section className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { num: "10+", label: "Certificates", icon: BookOpen },
            { num: "5", label: "World Records", icon: Trophy },
            { num: "3+", label: "National Awards", icon: Award },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="premium-card p-8 text-center"
            >
              <stat.icon size={24} className="text-primary mx-auto mb-4" />
              <p className="stat-number text-4xl mb-2">{stat.num}</p>
              <p className="font-display text-xs tracking-wider text-muted-foreground uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Certificates;
