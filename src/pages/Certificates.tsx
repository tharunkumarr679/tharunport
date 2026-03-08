import { motion } from "framer-motion";
import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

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
  {
    title: "World Book of Records — London",
    category: "World Record",
    detail: "Certificate of Participation — First Femto Satellite program, Rameswaram, 2021",
    image: c1,
  },
  {
    title: "Assist World Records",
    category: "World Record",
    detail: "Most Number of Femto Satellites Launched — Space Zone India, Feb 2021",
    image: c2,
  },
  {
    title: "Guinness World Records — Official Attempt",
    category: "World Record",
    detail: "Most users to take an online aeronomy lesson in 24 hours — Space Zone India, Feb 2021",
    image: c3,
  },
  {
    title: "India Book of Records",
    category: "National Record",
    detail: "Lightest Payload Launched — 13 grams, Rameswaram, Feb 2021",
    image: c4,
  },
  {
    title: "Asia Book of Records",
    category: "Continental Record",
    detail: "Maximum Payloads Launched at a Single Venue — 100 payloads, Feb 2021",
    image: c5,
  },
  {
    title: "Rotary Club of Arakkonam — Young Scientist 2021",
    category: "Award",
    detail: "Young Scientist Award — Tamil Nadu Science Forum & Rotary Club recognition",
    image: c6,
  },
  {
    title: "World Records Union",
    category: "World Record",
    detail: "Most pico-satellites launched in a hybrid rocket — APJ Kalam Mission 2023",
    image: u1,
  },
];

const galleryImages = [
  { src: co1, alt: "Certificate collection 1" },
  { src: co2, alt: "Certificate collection 2" },
];

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <PageLayout>
      {/* Page header */}
      <section className="pt-32 pb-20 border-b border-border/30">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label">Recognition</span>
            <h1 className="section-title">
              Certificates & <em className="italic font-light">Awards</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Certificate cards with images */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div
                  className="group border border-border/20 rounded-lg overflow-hidden hover:border-border/40 transition-all duration-500 bg-card cursor-pointer"
                  onClick={() => setSelectedImage(cert.image)}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-muted-foreground">
                      {cert.category}
                    </span>
                    <h3 className="font-serif text-base font-light text-foreground mt-1 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{cert.detail}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery section */}
      <section className="py-16 border-t border-border/30">
        <div className="section-container">
          <AnimatedSection>
            <span className="section-label">Gallery</span>
            <h2 className="font-serif text-2xl font-light text-foreground mb-8">
              All Certificates & <em className="italic">Moments</em>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryImages.map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div
                  className="rounded-lg overflow-hidden border border-border/20 cursor-pointer hover:border-border/40 transition-all duration-500"
                  onClick={() => setSelectedImage(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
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
                  <p className="font-serif text-3xl font-light text-foreground mb-2">{stat.num}</p>
                  <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            alt="Certificate"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
          <button
            className="absolute top-6 right-6 text-foreground/60 hover:text-foreground text-2xl font-light"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
        </motion.div>
      )}
    </PageLayout>
  );
};

export default Certificates;
