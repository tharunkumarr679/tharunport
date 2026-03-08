import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { X } from "lucide-react";

import a1 from "@/assets/a1.jpg";
import a2 from "@/assets/a2.jpg";
import a3 from "@/assets/a3.jpg";
import a4 from "@/assets/a4.jpg";
import a5 from "@/assets/a5.jpg";
import s1 from "@/assets/s1.jpg";
import s2 from "@/assets/s2.jpg";
import s3 from "@/assets/s3.jpg";
import co2_2 from "@/assets/co2-2.jpg";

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

const gallery = [
  { image: a1, title: "TNSF Young Scientist Award", category: "Award" },
  { image: a2, title: "Awards & Trophies Collection", category: "Gallery" },
  { image: a3, title: "TNSF Award Ceremony", category: "Event" },
  { image: a4, title: "TNSF District Conference Award", category: "Event" },
  { image: a5, title: "Space Zone India — Certificate Ceremony", category: "Satellite" },
  { image: s1, title: "Femto Satellite Launch Event", category: "Satellite" },
  { image: s2, title: "India's First Hybrid Rocket — Sun News", category: "Media" },
  { image: s3, title: "100 Femto Satellite — Payload Cubes Challenge", category: "Satellite" },
  { image: co2_2, title: "All Achievements & Moments", category: "Gallery" },
];

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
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
                <span className="font-serif text-3xl sm:text-4xl font-light text-foreground/8 group-hover:text-foreground/20 transition-colors duration-700 flex-shrink-0 sm:w-20">
                  {item.num}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3 flex-wrap">
                    <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-accent border border-accent/20 px-3 py-1">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-light text-foreground mb-2 group-hover:text-foreground/80 transition-colors duration-500">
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

      {/* Photo Gallery */}
      <section className="py-16 border-t border-border/30">
        <div className="section-container">
          <AnimatedSection>
            <span className="section-label">Gallery</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-foreground mb-8">
              Moments & <em className="italic">Memories</em>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {gallery.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div
                  className="group border border-border/20 rounded-md overflow-hidden hover:border-border/50 hover:shadow-lg transition-all duration-400 bg-card cursor-pointer"
                  onClick={() => setSelectedImage(item.image)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <span className="text-[9px] font-sans tracking-[0.15em] uppercase text-muted-foreground">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xs sm:text-sm font-light text-foreground mt-0.5 leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured callout */}
      <section className="py-24 border-t border-border/30">
        <div className="section-container text-center">
          <AnimatedSection>
            <span className="section-label">Featured</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-4">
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

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={selectedImage}
              alt="Achievement preview"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-secondary/50 hover:bg-secondary text-foreground/70 hover:text-foreground transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Achievements;
