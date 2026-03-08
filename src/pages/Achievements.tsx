import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const achievements = [
  {
    num: "01",
    title: "Femto Satellite — Space Zone India",
    description: "Complete journey in rocket science and space technology. Led as student representative for Ranipet District. Successfully launched India's first Femto Satellite earning 5 world records.",
    tag: "Satellite",
  },
  {
    num: "02",
    title: "Rhumi 1 Mission — BBC News",
    description: "Groundbreaking contributions to rocket science showcased globally with coverage by BBC News. Innovative efforts and key milestones recognized internationally.",
    tag: "International",
  },
  {
    num: "03",
    title: "Rocket Science Training — Russia",
    description: "Milestones achieved during training in Russia reflecting dedication, innovation, and passion for space technology with recognition from renowned international experts.",
    tag: "Research",
  },
  {
    num: "04",
    title: "India's First Hybrid Rocket",
    description: "Developed under the Dr. A.P.J. Abdul Kalam SLV Mission. Demonstrated innovative engineering and sustainable fuel technology for next-generation propulsion.",
    tag: "First in India",
  },
  {
    num: "05",
    title: "District Collector Recognition",
    description: "Honorable District Collector Valamathi personally invited and appreciated our efforts and contributions in the field of science and technology.",
    tag: "Recognition",
  },
  {
    num: "06",
    title: "Power Pulse — AI Project",
    description: "Artificial Intelligence project recognized by Naan Mudhalvan and AICTE for innovative application of machine learning to solve real-world problems.",
    tag: "AI / ML",
  },
];

const Achievements = () => (
  <PageLayout>
    {/* Page header */}
    <section className="pt-32 pb-20 border-b border-border/30">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-label">Milestones</span>
          <h1 className="section-title">
            Achievement <em className="italic font-light">highlights</em>
          </h1>
        </motion.div>
      </div>
    </section>

    {/* Achievement list */}
    <section className="py-16">
      <div className="section-container">
        {achievements.map((item, i) => (
          <AnimatedSection key={i} delay={i * 0.08}>
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 py-12 border-b border-border/20 group">
              {/* Number */}
              <span className="font-serif text-5xl sm:text-7xl font-light text-foreground/8 group-hover:text-foreground/20 transition-colors duration-700 flex-shrink-0 sm:w-28">
                {item.num}
              </span>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3 flex-wrap">
                  <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-accent border border-accent/20 px-3 py-1">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-foreground mb-3 group-hover:text-foreground/80 transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    {/* Featured callout */}
    <section className="py-24 border-t border-border/30">
      <div className="section-container text-center">
        <AnimatedSection>
          <span className="section-label">Featured</span>
          <h2 className="font-serif text-5xl sm:text-7xl font-light text-foreground mb-4">
            Featured in <em className="italic">BBC News</em>
          </h2>
          <div className="divider mx-auto mb-6" />
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Our Rhumi 1 Mission and contributions to rocket science gained international 
            media attention and coverage by BBC News.
          </p>
        </AnimatedSection>
      </div>
    </section>
  </PageLayout>
);

export default Achievements;
