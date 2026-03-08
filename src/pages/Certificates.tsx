import { motion } from "framer-motion";
import { Award } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const certGroups = [
  {
    title: "Femto Satellite — 5 World Records",
    description:
      "Awarded for our first Femto Satellite program: Guinness World Records, World Book of Records, Indian Book of Records, Assist World Records, and Asian Book of Records.",
    count: 5,
    highlight: true,
  },
  {
    title: "Young Scientist Award — Tamil Nadu Science Forum",
    description:
      "Honored with the Young Scientist Award in 2021 and 2022 for innovative contributions to science, technology, and space research.",
    count: 2,
  },
  {
    title: "Young Scientist Award — Rotary Club",
    description:
      "In 2021, the Rotary Club recognized dedication to science and innovation with the prestigious Young Scientist Award for advancing rocket science and satellite technology.",
    count: 1,
  },
  {
    title: "Balloon Satellite Launch — Rameshwaram",
    description:
      "Launch of our first balloon satellite initiated under the guidance of ISRO scientist Dr. Mayilsamy Annadurai and Padma Shri, Padma Bhushan awardee Dr. A. Sivathanu Pillai.",
    count: 1,
  },
  {
    title: "Hybrid Rocket — World Union Book of Records",
    description:
      "The historic launch of our first hybrid rocket, internationally recognized by the World Union Book of Records. Demonstrated innovative engineering and sustainable fuel technology.",
    count: 1,
    highlight: true,
  },
];

const Certificates = () => (
  <PageLayout>
    <section className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">
            <span className="gradient-text">Certificates & Awards</span>
          </h1>
          <div className="line-accent w-20 mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Recognitions from prestigious global and national organizations.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {certGroups.map((cert, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div
                className={`glass-card hover-glow p-8 group ${
                  cert.highlight ? "border-primary/30" : ""
                }`}
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Award size={24} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-lg font-display font-semibold text-foreground">
                        {cert.title}
                      </h3>
                      {cert.highlight && (
                        <span className="text-xs font-display font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Summary stat */}
        <AnimatedSection delay={0.5} className="mt-16">
          <div className="glass-card p-10 text-center max-w-md mx-auto">
            <p className="text-5xl font-display font-bold gradient-text mb-2">10+</p>
            <p className="text-muted-foreground font-display">
              Certificates & Awards from Global Organizations
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </PageLayout>
);

export default Certificates;
