import { motion } from "framer-motion";
import { Rocket, Satellite, Globe, Award, Newspaper, Users } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const achievements = [
  {
    title: "Space Zone India — Femto Satellite Journey",
    description:
      "Complete journey in rocket science and space technology — challenges faced, innovations developed, and milestones achieved. Collaborated with experts and contributed to groundbreaking space research.",
    icon: Satellite,
    tag: "Satellite",
  },
  {
    title: "Rhumi 1 Mission — BBC News Coverage",
    description:
      "Groundbreaking contributions to rocket science showcased globally, including innovative efforts, key milestones, and international recognition with coverage by BBC News.",
    icon: Globe,
    tag: "International",
  },
  {
    title: "Russia — Rocket Science Milestones",
    description:
      "Milestones achieved during training in Russia reflecting dedication, innovation, and passion for space technology, with recognition from renowned international experts.",
    icon: Rocket,
    tag: "Research",
  },
  {
    title: "India's First Femto Satellite",
    description:
      "Successfully launched under Space Zone India. Served as the student lead representing Ranipet District for this landmark achievement in Indian space history.",
    icon: Satellite,
    tag: "1st in India",
  },
  {
    title: "India's First Hybrid Rocket",
    description:
      "Developed under the Dr. A.P.J. Abdul Kalam SLV Mission, showcasing commitment to innovation and advancement in rocket science and sustainable propulsion.",
    icon: Rocket,
    tag: "1st in India",
  },
  {
    title: "District Collector Recognition",
    description:
      "Honorable District Collector Valamathi invited and appreciated our efforts and the path taken in the field of science and technology.",
    icon: Users,
    tag: "Recognition",
  },
];

const Achievements = () => (
  <PageLayout>
    {/* Hero banner */}
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="floating-orb w-[400px] h-[400px] -top-40 -left-40 opacity-30" />
      <div className="scan-line" />
      <div className="section-container relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">Milestones</span>
          <h1 className="font-heading text-5xl sm:text-7xl font-bold text-foreground mt-3">
            Achievement <span className="gradient-text">Highlights</span>
          </h1>
          <div className="glow-line w-20 mt-4 mb-6" />
          <p className="text-muted-foreground max-w-xl text-lg">
            Key milestones and recognitions in innovation, rocket science, and space technology.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Achievement grid */}
    <section className="py-16">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="premium-card p-8 h-full group">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center border border-primary/20 bg-primary/5 group-hover:bg-primary/10 transition-all duration-500">
                    <item.icon size={22} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-3">
                      <span className="font-display text-[10px] tracking-[0.15em] text-primary bg-primary/8 border border-primary/15 px-2.5 py-0.5 rounded-full uppercase">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Featured stat */}
    <section className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="premium-card p-12 sm:p-16 text-center relative overflow-hidden"
        >
          <div className="floating-orb w-[300px] h-[300px] -top-40 left-1/2 -translate-x-1/2 opacity-30" />
          <div className="relative z-10">
            <Newspaper size={36} className="text-primary mx-auto mb-6" />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Featured in <span className="gradient-text">BBC News</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Our Rhumi 1 Mission and contributions to rocket science gained international media 
              attention and coverage by BBC News.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Achievements;
