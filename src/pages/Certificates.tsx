import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import { X, Eye } from "lucide-react";

import c1 from "@/assets/c1.jpg";
import c2 from "@/assets/c2.jpg";
import c3 from "@/assets/c3.jpg";
import c4 from "@/assets/c4.jpg";
import c5 from "@/assets/c5.jpg";
import c6 from "@/assets/c6.jpg";
import co1 from "@/assets/co1.jpg";
import co2 from "@/assets/co2.jpg";
import u1 from "@/assets/u1.jpg";

const certificates = [
  { title: "World Book of Records", subtitle: "London", category: "World Record", year: "2021", image: c1 },
  { title: "Assist World Records", subtitle: "Research Foundation", category: "World Record", year: "2021", image: c2 },
  { title: "Guinness World Records", subtitle: "Official Attempt", category: "World Record", year: "2021", image: c3 },
  { title: "India Book of Records", subtitle: "Lightest Payload", category: "National", year: "2021", image: c4 },
  { title: "Asia Book of Records", subtitle: "Maximum Payloads", category: "Continental", year: "2021", image: c5 },
  { title: "Rotary Club Award", subtitle: "Young Scientist", category: "Award", year: "2021", image: c6 },
  { title: "World Records Union", subtitle: "Hybrid Rocket Mission", category: "World Record", year: "2023", image: u1 },
  { title: "Certificate Collection", subtitle: "All Awards", category: "Gallery", year: "", image: co1 },
  { title: "Achievements Gallery", subtitle: "Moments & Memories", category: "Gallery", year: "", image: co2 },
];

const stats = [
  { num: "10+", label: "Certificates" },
  { num: "06", label: "World Records" },
  { num: "03", label: "Awards" },
];

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <PageLayout>
      {/* Hero header */}
      <section className="pt-32 pb-8">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-12 h-12 rounded-full border border-accent/40 flex items-center justify-center mb-6"
            >
              <span className="text-accent text-lg">✦</span>
            </motion.div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-foreground">
              Certificates & Awards
            </h1>
            <p className="text-muted-foreground text-sm mt-4 max-w-md">
              A collection of world records, national recognitions, and achievements in science & innovation
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center gap-8 sm:gap-16 mt-10 mb-4"
          >
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="font-serif text-2xl sm:text-3xl text-foreground">{s.num}</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bento-style certificate grid */}
      <section className="py-8 pb-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {certificates.map((cert, i) => {
              // Make first and last items span 2 columns on larger screens
              const isLarge = i === 0 || i === 7;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative group cursor-pointer overflow-hidden rounded-lg ${
                    isLarge ? "col-span-2 row-span-1" : ""
                  }`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setSelectedImage(cert.image)}
                >
                  {/* Image */}
                  <div className={`${isLarge ? "aspect-[16/10]" : "aspect-[3/4]"} overflow-hidden bg-secondary`}>
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-50"
                      loading="lazy"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category pill */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                    <span className="px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] tracking-[0.15em] uppercase font-sans bg-background/70 backdrop-blur-md text-foreground/80 rounded-full border border-border/30">
                      {cert.category}
                    </span>
                  </div>

                  {/* Year badge */}
                  {cert.year && (
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                      <span className="text-[10px] sm:text-xs font-mono text-foreground/50 bg-background/50 backdrop-blur-md px-2 py-0.5 rounded-full">
                        {cert.year}
                      </span>
                    </div>
                  )}

                  {/* Hover content */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
                  >
                    <h3 className="font-serif text-sm sm:text-base text-foreground font-light leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-foreground/60 mt-1">{cert.subtitle}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-accent">
                      <Eye className="w-3 h-3" />
                      <span className="text-[10px] tracking-wider uppercase">View</span>
                    </div>
                  </motion.div>

                  {/* Subtle border glow on hover */}
                  <div className="absolute inset-0 rounded-lg border border-accent/0 group-hover:border-accent/30 transition-all duration-500 pointer-events-none" />
                </motion.div>
              );
            })}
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              src={selectedImage}
              alt="Certificate preview"
              className="max-w-full max-h-[88vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.15 }}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 w-10 h-10 rounded-full bg-secondary/60 backdrop-blur-md hover:bg-secondary border border-border/30 flex items-center justify-center text-foreground/70 hover:text-foreground transition-all"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Certificates;
