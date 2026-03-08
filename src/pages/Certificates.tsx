import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { X, Award, Rocket, Satellite, Brain, Shield } from "lucide-react";

import c1 from "@/assets/c1.jpg";
import c2 from "@/assets/c2.jpg";
import c3 from "@/assets/c3.jpg";
import c4 from "@/assets/c4.jpg";
import c5 from "@/assets/c5.jpg";
import c6 from "@/assets/c6.jpg";
import co1 from "@/assets/co1.jpg";
import co2 from "@/assets/co2.jpg";
import u1 from "@/assets/u1.jpg";
import i1 from "@/assets/i1.jpg";
import o1 from "@/assets/o1.jpg";
import t1 from "@/assets/t1.jpg";

const certTimeline = [
  {
    year: "2021",
    icon: Award,
    items: [
      "Young Scientist Award — TNSF",
      "Young Scientist Award — Rotary Club",
      "National Level Science Exhibition — 4th Place",
      "State Level Science Exhibition — 3rd Prize",
      "District Level Science Exhibition — 1st Prize",
    ],
  },
  {
    year: "2022",
    icon: Satellite,
    items: [
      "Guinness World Record — Femto Satellite",
      "World Book of Records — London",
      "Asian Book of Records",
      "India Book of Records",
      "Assist World Records",
      "World Records Union",
      "Rocket Science — Level 1 to 4 Complete",
      "Satellite Course Complete",
    ],
  },
  {
    year: "2023",
    icon: Rocket,
    items: [
      "India's First Hybrid Rocket Certificate",
      "Honourable Students Award — Sarvam Foundation",
      "Russian Space Research Centre Training",
      "ISRO Scientist Project Present Program",
    ],
  },
  {
    year: "2024",
    icon: Brain,
    items: [
      "NASA Space Apps Challenge — Finalist",
      "Best Research Student Award — AEVA KSRCT",
      "AI-ML Virtual Internship — Google for Developers (10 Weeks)",
      "Naanmuthalvan Niralthiruvizha — ₹10,000 Winner",
      "Power Pulse AI — Recognized by AICTE & Naan Mudhalvan",
    ],
  },
  {
    year: "2025",
    icon: Shield,
    items: [
      "Oracle Certified DevOps Professional — Oracle University",
      "Docker Foundations Professional — LinkedIn Learning",
      "Generative AI by Microsoft — LinkedIn Learning",
      "18-Hour Cyber Security — University of Potomac, Washington",
      "AIML & Full-Stack Developer Intern — CubeAI Solutions, Bengaluru",
    ],
  },
];

const certificates = [
  { title: "World Book of Records — London", category: "World Record", image: c1 },
  { title: "Assist World Records", category: "World Record", image: c2 },
  { title: "Guinness World Records", category: "World Record", image: c3 },
  { title: "India Book of Records", category: "National Record", image: c4 },
  { title: "Asia Book of Records", category: "Continental Record", image: c5 },
  { title: "Rotary Club — Young Scientist 2021", category: "Award", image: c6 },
  { title: "World Records Union", category: "World Record", image: u1 },
  { title: "AI-ML Virtual Internship — Google for Developers", category: "Internship", image: i1 },
  { title: "Oracle Certified DevOps Professional", category: "Certification", image: o1 },
  { title: "NCERT Exam — KS Rangasamy College", category: "Achievement", image: t1 },
  { title: "All Certificates Collection", category: "Gallery", image: co1 },
  { title: "Achievements & Moments", category: "Gallery", image: co2 },
];

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <PageLayout>
      {/* Page header */}
      <section className="pt-24 sm:pt-32 pb-10 sm:pb-16 border-b border-border/30">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label text-[9px] sm:text-xs">Recognition</span>
            <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl font-light text-foreground leading-tight">
              Certificates & <em className="italic font-light">Awards</em>
            </h1>
            <p className="text-[10px] sm:text-sm text-muted-foreground mt-2 sm:mt-3">Click on any certificate to view full size</p>
          </motion.div>
        </div>
      </section>

      {/* Certificate Gallery */}
      <section className="py-8 sm:py-12">
        <div className="section-container">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
            {certificates.map((cert, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div
                  className="group border border-border/20 rounded-md overflow-hidden hover:border-border/50 hover:shadow-lg transition-all duration-400 bg-card cursor-pointer"
                  onClick={() => setSelectedImage(cert.image)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2 sm:p-3">
                    <span className="text-[7px] sm:text-[9px] font-sans tracking-[0.15em] uppercase text-muted-foreground">
                      {cert.category}
                    </span>
                    <h3 className="font-serif text-[10px] sm:text-sm font-light text-foreground mt-0.5 leading-snug line-clamp-2">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Timeline */}
      <section className="py-10 sm:py-16 border-t border-border/20">
        <div className="section-container">
          <AnimatedSection className="mb-6 sm:mb-10">
            <span className="text-[8px] sm:text-[10px] font-sans tracking-[0.3em] uppercase text-accent mb-2 block">Journey</span>
            <h2 className="font-serif text-lg sm:text-2xl lg:text-3xl font-light text-foreground">
              Certification <em className="italic">timeline</em>
            </h2>
          </AnimatedSection>

          <div className="relative max-w-3xl">
            <div className="absolute left-[14px] sm:left-[18px] top-0 bottom-0 w-px bg-border/30" />

            {certTimeline.map((group, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-9 sm:pl-12 pb-6 sm:pb-8 last:pb-0"
              >
                <div className="absolute left-1.5 sm:left-2.5 top-1 w-3 h-3 sm:w-[14px] sm:h-[14px] rounded-full border-2 border-accent/40 bg-background z-10" />

                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-serif text-sm sm:text-lg font-light text-accent">{group.year}</span>
                    <group.icon className="w-3 h-3 sm:w-4 sm:h-4 text-accent/50" />
                  </div>
                  <div className="bg-card/50 rounded-xl p-3 sm:p-4 border border-border/15 space-y-1 sm:space-y-1.5">
                    {group.items.map((item, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + j * 0.04 }}
                        className="flex items-start gap-2 group/item"
                      >
                        <span className="w-1 h-1 rounded-full bg-accent/40 mt-1.5 flex-shrink-0" />
                        <span className="text-[10px] sm:text-xs text-muted-foreground group-hover/item:text-foreground transition-colors duration-300">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-10 sm:py-16 border-t border-border/30">
        <div className="section-container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border/30 max-w-2xl mx-auto">
            {[
              { num: "84+", label: "Certificates" },
              { num: "06+", label: "World Records" },
              { num: "12+", label: "National Awards" },
              { num: "10+", label: "Internships" },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-background p-4 sm:p-6 text-center elegant-card">
                  <p className="font-serif text-lg sm:text-2xl font-light text-foreground mb-1">{stat.num}</p>
                  <p className="text-[7px] sm:text-[10px] font-sans tracking-[0.15em] sm:tracking-[0.2em] uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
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
              alt="Certificate preview"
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

export default Certificates;
