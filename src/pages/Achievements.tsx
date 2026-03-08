import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const achievements = [
  {
    title: "Space Zone India — Femto Satellite Journey",
    description:
      "Our complete journey in rocket science and space technology — challenges faced, innovations developed, and milestones achieved. We seized opportunities to learn, collaborate with experts, and contribute to groundbreaking space research.",
    icon: "🛰️",
  },
  {
    title: "Rhumi 1 Mission — BBC News Coverage",
    description:
      "The Rhumi 1 Mission showcased groundbreaking contributions to rocket science and space technology, including innovative efforts, key milestones, and global recognition with coverage by BBC News.",
    icon: "📡",
  },
  {
    title: "Russia — Rocket Science Milestones",
    description:
      "Our incredible journey in rocket science captured the milestones achieved during our time in Russia. This reflects our dedication, innovation, and passion for space technology, as well as recognition from renowned experts.",
    icon: "🚀",
  },
  {
    title: "India's First Femto Satellite",
    description:
      "The Femto Satellite was successfully launched under the Space Zone India program. I served as the student lead representing Ranipet District for this remarkable achievement.",
    icon: "⭐",
  },
  {
    title: "India's First Hybrid Rocket",
    description:
      "Another major milestone — India's first hybrid rocket developed under the Dr. A.P.J. Abdul Kalam SLV Mission, showcasing our commitment to innovation and advancement in rocket science.",
    icon: "🔬",
  },
  {
    title: "District Collector Recognition",
    description:
      "The honorable District Collector Valamathi invited and appreciated our efforts and the path we have taken in the field of science and technology.",
    icon: "🏆",
  },
];

const Achievements = () => (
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
            <span className="gradient-text">Achievement Highlights</span>
          </h1>
          <div className="line-accent w-20 mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Key milestones and recognitions in innovation, rocket science, and space technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card hover-glow p-8 h-full group">
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform inline-block">
                  {item.icon}
                </span>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Achievements;
