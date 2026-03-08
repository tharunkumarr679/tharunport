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
import n1 from "@/assets/n1.jpg";
import n2 from "@/assets/n2.jpg";
import n3 from "@/assets/n3.jpg";
import q1 from "@/assets/q1.jpg";
import q2 from "@/assets/q2.jpg";
import q3 from "@/assets/q3.jpg";
import q4 from "@/assets/q4.jpg";
import q5 from "@/assets/q5.jpg";
import q6 from "@/assets/q6.jpg";
import q7 from "@/assets/q7.jpg";
import q8 from "@/assets/q8.jpg";
import q9 from "@/assets/q9.jpg";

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
  { image: n1, title: "NASA International Space Apps Challenge — Finalist", category: "Hackathon" },
  { image: n2, title: "Naanmuthalvan Niralthiruvizha — ₹10,000 Winners", category: "Award" },
  { image: n3, title: "Earth & Space Hackathon — Award Ceremony", category: "Hackathon" },
  { image: q1, title: "Russia Trip — The Hindu News Coverage", category: "Media" },
  { image: q2, title: "Russia Space Centre Visit — Tamil News", category: "Media" },
  { image: q3, title: "Russia Space Research Centre — Student Selection", category: "Media" },
  { image: q4, title: "Institution of Engineers — Russia Trip Felicitation", category: "Event" },
  { image: q5, title: "Russia Trip — Multi-Media News Coverage", category: "Media" },
  { image: q6, title: "Satellite Launch — Hindu Tamil Thisai", category: "Media" },
  { image: q7, title: "Deccan Chronicle — Satellite Launch Coverage", category: "Media" },
  { image: q8, title: "Dinakaran — Sounding Rocket Launch", category: "Media" },
  { image: q9, title: "APJAKSLV Mission 2023 — News Coverage", category: "Media" },
];

const achievements = [
  { num: "01", tag: "Rocketry", title: "Rhumi 1 Mission", description: "Successfully designed and launched India's first hybrid rocket, gaining national and international recognition.", icon: "🚀" },
  { num: "02", tag: "Satellite", title: "Femto Satellite Launch", description: "Led the development and launch of femto satellites as part of the 100 Femto Satellite Payload Cubes Challenge.", icon: "🛰️" },
  { num: "03", tag: "Award", title: "TNSF Young Scientist Award", description: "Received the Tamil Nadu Science Forum Young Scientist Award for outstanding contributions to science and innovation.", icon: "🏆" },
  { num: "04", tag: "Media", title: "BBC News Feature", description: "Featured in BBC News for the Rhumi 1 Mission and contributions to rocket science and space technology.", icon: "📺" },
  { num: "05", tag: "International", title: "Russia Trip — Rocket Science", description: "Traveled to Russia for advanced rocket science analysis, gaining hands-on experience and international exposure.", icon: "🌍" },
  { num: "06", tag: "Hackathon", title: "NASA Space Apps Challenge", description: "Finalized for NASA International Space Hackathon — 58,000 participants from 152 countries.", icon: "🧑‍🚀" },
  { num: "07", tag: "Award", title: "Naanmuthalvan — ₹10,000 Winners", description: "Won ₹10,000 prize at Tamil Nadu Skill Development Corporation's Naanmuthalvan Niralthiruvizha.", icon: "🥇" },
];

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <PageLayout>
      {/* Page header */}
      <section className="pt-28 pb-4">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label text-[9px]">Milestones</span>
            <h1 className="font-serif text-xl sm:text-2xl font-light text-foreground">
              Achievement <em className="italic font-light">highlights</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Achievement cards - Modern grid */}
      <section className="py-6">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -6, scale: 1.02 }}
                onHoverStart={() => setHoveredIndex(i)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl border border-border/20 bg-card p-5 h-full transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-xl group-hover:shadow-accent/5">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon + tag */}
                  <div className="relative z-10 flex items-start justify-between mb-3">
                    <motion.span
                      className="text-3xl"
                      animate={hoveredIndex === i ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-[9px] font-sans tracking-[0.2em] uppercase text-accent/70 border border-accent/15 px-2 py-0.5 rounded-full bg-accent/5">
                      {item.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="font-serif text-sm font-medium text-foreground mb-1.5 group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent via-primary to-accent"
                    initial={{ width: "0%" }}
                    animate={{ width: hoveredIndex === i ? "100%" : "0%" }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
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
              Our Rhumi 1 Mission and contributions to rocket science gained international media attention and coverage
              by BBC News.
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
