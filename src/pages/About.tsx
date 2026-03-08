import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import tarunImg from "@/assets/tarun.jpg";

const expertise = [
  {
    title: "Rocket Science",
    desc: "4-year specialization under Padma Shri Dr. A. Sivathanu Pillai, renowned ISRO scientist",
  },
  {
    title: "Satellite Technology",
    desc: "Led India's first Femto Satellite program with 5 world records including Guinness",
  },
  {
    title: "Artificial Intelligence",
    desc: "AI/ML projects including 'Power Pulse' recognized by Naan Mudhalvan & AICTE",
  },
  {
    title: "Full-Stack Development",
    desc: "Building modern web applications with cutting-edge technologies and frameworks",
  },
];

const timeline = [
  { year: "2021", title: "Young Scientist Award", detail: "Tamil Nadu Science Forum & Rotary Club" },
  { year: "2022", title: "India's First Femto Satellite", detail: "5 World Records — Space Zone India" },
  { year: "2023", title: "India's First Hybrid Rocket", detail: "Dr. APJ Abdul Kalam SLV Mission" },
  { year: "2024", title: "Power Pulse AI Project", detail: "Recognized by Naan Mudhalvan & AICTE" },
];

const About = () => (
  <PageLayout>
    {/* Page header */}
    <section className="pt-32 pb-20 border-b border-border/30">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-label">About</span>
          <h1 className="section-title">
            The story <em className="italic font-light">behind</em>
          </h1>
        </motion.div>
      </div>
    </section>

    {/* Bio */}
    <section className="py-24">
      <div className="section-container">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="img-zoom">
              <img src={tarunImg} alt="TharunKumar R" className="w-full aspect-[3/4] object-cover" />
            </div>
          </motion.div>

          <AnimatedSection delay={0.2} className="lg:col-span-3">
            <span className="text-xs font-sans tracking-[0.25em] uppercase text-accent mb-4 block">
              BE.CSE (AI & ML)
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-2 leading-tight">
              Mr. R. TharunKumar
            </h2>
            <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-10">
              Young Scientist &nbsp;·&nbsp; Rocket Science Student
            </p>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I have completed a 4-year specialization in rocket technology, trained under Padma Shri, Padma Bhushan
                Dr. A. Sivathanu Pillai, a renowned ISRO scientist. I have led India's first Femto Satellite program,
                earning five prestigious global recognitions, including Guinness World Records and Asian Book of
                Records.
              </p>
              <p>
                I developed India's first hybrid rocket under the Dr. A.P.J. Abdul Kalam SLV Mission. Alongside my
                aerospace achievements, I have worked on multiple Artificial Intelligence projects, including the 'Power
                Pulse' project, recently recognized by Naan Mudhalvan and AICTE.
              </p>
              <p>
                Skilled in AI, Machine Learning, and Full-Stack Development, I aim to combine technology and innovation
                to create impactful solutions for the future of space exploration and advanced computing.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Expertise */}
    <section className="py-24 border-t border-border/30">
      <div className="section-container">
        <AnimatedSection className="mb-16">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">
            Areas of <em className="italic font-light">excellence</em>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-px bg-border/30">
          {expertise.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="elegant-card p-10 h-full bg-background">
                <span className="font-serif text-2xl sm:text-3xl font-light text-foreground/10 block mb-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-lg font-light text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-24 border-t border-border/30">
      <div className="section-container">
        <AnimatedSection className="mb-16">
          <span className="section-label">Timeline</span>
          <h2 className="section-title">
            The <em className="italic font-light">journey</em>
          </h2>
        </AnimatedSection>

        <div className="max-w-3xl">
          {timeline.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex gap-8 sm:gap-12 py-8 border-b border-border/20 group">
                <span className="font-serif text-2xl sm:text-3xl font-light text-foreground/20 group-hover:text-foreground/50 transition-colors duration-500 flex-shrink-0 w-16">
                  {item.year}
                </span>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-light text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-12" delay={0.5}>
          <Link to="/achievements" className="btn-outline">
            View Achievements
            <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </PageLayout>
);

export default About;
