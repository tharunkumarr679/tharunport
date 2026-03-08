import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Rocket, Satellite, Brain, Code, Award, Star, Shield, Globe, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import tarunImg from "@/assets/tarun.jpg";

const expertise = [
  {
    title: "Rocket Science",
    desc: "4-year ISRO Scientist trained under Padma Shri Dr. A. Sivathanu Pillai · 3 years Rocket Science student",
    icon: Rocket,
    gradient: "from-orange-500/20 to-red-500/10",
  },
  {
    title: "Satellite Technology",
    desc: "Led India's first Femto Satellite program — Guinness, Asian, Indian, World Union & Assist Book of Records",
    icon: Satellite,
    gradient: "from-blue-500/20 to-cyan-500/10",
  },
  {
    title: "AI & Machine Learning",
    desc: "Agentic AI · Generative AI · OpenCV · Python · Power Pulse project recognized by AICTE & Naan Mudhalvan",
    icon: Brain,
    gradient: "from-purple-500/20 to-pink-500/10",
  },
  {
    title: "Full-Stack Development",
    desc: "React.js · Node.js · MongoDB · Supabase · Java · 2+ years experience in Web & Mobile App development",
    icon: Code,
    gradient: "from-green-500/20 to-emerald-500/10",
  },
  {
    title: "Cyber Security",
    desc: "IDS · IPS · EDR · 18-hour Cyber Security session by University of Potomac, Washington · Docker certified",
    icon: Shield,
    gradient: "from-red-500/20 to-orange-500/10",
  },
  {
    title: "Leadership & Community",
    desc: "TNSF Community Member · IGEN Green Engineers · Young Scientist Ranipet District Admin · Sidra Hub Team Lead",
    icon: Globe,
    gradient: "from-cyan-500/20 to-blue-500/10",
  },
];

const skills = [
  "Java", "JavaScript", "React.js", "Node.js", "Python", "HTML/CSS",
  "Agentic AI", "Generative AI", "OpenCV", "SQL", "MongoDB", "Supabase",
  "UI/UX", "Docker", "Cyber Security", "IDS/IPS/EDR",
];

const timeline = [
  { year: "2021", title: "Young Scientist Award · Science Exhibitions", detail: "TNSF & Rotary Club Awards · National, State & District level science exhibition prizes", icon: Award },
  { year: "2022", title: "India's First Femto Satellite", detail: "5 World Records — Guinness, Asian, Indian, World Union & Assist Book of Records", icon: Satellite },
  { year: "2023", title: "Russia Trip · TNSF Award · Sarvam Foundation", detail: "Russian Space Centre training · Honourable Students Award by Sarvam Foundation", icon: Rocket },
  { year: "2024", title: "Hybrid Rocket · NASA Finalist · AI Projects", detail: "Dr. APJ Abdul Kalam SLV Mission · NASA Space Apps Challenge · Best Research Student at KSRCT", icon: Brain },
  { year: "2025", title: "AI/ML Engineering · Full-Stack Innovation", detail: "Isaiplay · Ratehub · Civic Eye · Atmos Guard · Sidra Hub — building next-gen solutions", icon: Star },
];

const stats = [
  { value: "5+", label: "World Records" },
  { value: "4+", label: "Years in Rocketry" },
  { value: "14+", label: "Projects" },
  { value: "10+", label: "Certifications" },
];

const About = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const [activeTimeline, setActiveTimeline] = useState<number | null>(null);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section ref={heroRef} className="pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden">
        <div className="section-container">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 sm:gap-10 items-center">
            {/* Image - shows first on mobile */}
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-40 sm:w-56 mx-auto lg:max-w-sm lg:w-full lg:order-2"
            >
              <div className="relative overflow-hidden rounded-full lg:rounded-2xl group">
                <img
                  src={tarunImg}
                  alt="TharunKumar R"
                  className="w-full aspect-square object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              style={{ y: textY }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:order-1"
            >
              <motion.span
                className="inline-block text-[8px] sm:text-[10px] font-sans tracking-[0.3em] uppercase text-accent border border-accent/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full mb-3 sm:mb-5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                About Me
              </motion.span>

              <h1 className="font-serif text-xl sm:text-3xl font-light text-foreground mb-2 sm:mb-3 leading-[1.15]">
                Er. R. <em className="italic text-accent">TharunKumar</em>
              </h1>

              <p className="text-[9px] sm:text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mb-4 sm:mb-6">
                Young Scientist &nbsp;·&nbsp; BE.CSE (AI & ML)
              </p>

              <div className="space-y-3 sm:space-y-4 text-[11px] sm:text-sm text-muted-foreground leading-relaxed max-w-lg">
                <p>
                  Highly motivated professional with 4+ years of ISRO Scientist training under Padma Shri
                  Dr. A. Sivathanu Pillai. Led India's first Femto Satellite program earning 5 world records
                  including Guinness, and developed India's first hybrid rocket under the APJ Abdul Kalam SLV Mission.
                </p>
                <p>
                  Trained at the Russian Space Research Centre. Skilled in AI/ML, Full-Stack Development, and
                  Cyber Security. Currently pursuing B.E. in AI & ML at K.S. Rangasamy College of Technology.
                </p>
              </div>

              {/* Download CV */}
              <motion.a
                href="/Tharun_Resume.pdf"
                download
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 mt-4 sm:mt-6 px-5 sm:px-6 py-2 sm:py-2.5 bg-accent text-accent-foreground text-[9px] sm:text-xs font-sans tracking-[0.15em] uppercase rounded-full hover:shadow-lg transition-all duration-300"
              >
                <Download size={14} />
                Download CV
              </motion.a>

              {/* Skills pills */}
              <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-4 sm:mt-6">
                {skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.03, duration: 0.3 }}
                    className="text-[7px] sm:text-[9px] font-sans tracking-[0.1em] uppercase text-accent/80 border border-accent/15 px-1.5 sm:px-2 py-0.5 rounded-full bg-accent/5 hover:bg-accent/10 hover:border-accent/30 transition-colors duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                    className="text-center"
                  >
                    <span className="block font-serif text-lg sm:text-2xl font-light text-accent">{stat.value}</span>
                    <span className="text-[7px] sm:text-[9px] font-sans tracking-[0.15em] uppercase text-muted-foreground">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise - Interactive Cards */}
      <section className="py-16 border-t border-border/20">
        <div className="section-container">
          <AnimatedSection className="mb-10">
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-accent mb-2 block">Expertise</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-foreground">
              Areas of <em className="italic">excellence</em>
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group cursor-pointer"
              >
                <div className={`relative overflow-hidden rounded-xl border border-border/20 p-6 h-full bg-card transition-all duration-500 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/5`}>
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10 flex items-start gap-4">
                    <motion.div
                      className="p-2.5 rounded-lg bg-accent/10 border border-accent/10 group-hover:bg-accent/20 transition-colors duration-300"
                      whileHover={{ rotate: 10 }}
                    >
                      <item.icon className="w-5 h-5 text-accent" />
                    </motion.div>
                    <div>
                      <h3 className="font-serif text-base font-medium text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Bottom line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent to-primary"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "30%" }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline - Interactive */}
      <section className="py-16 border-t border-border/20">
        <div className="section-container">
          <AnimatedSection className="mb-10">
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-accent mb-2 block">Timeline</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-foreground">
              The <em className="italic">journey</em>
            </h2>
          </AnimatedSection>

          <div className="relative max-w-2xl">
            {/* Vertical line */}
            <div className="absolute left-[18px] top-0 bottom-0 w-px bg-border/30" />

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                onHoverStart={() => setActiveTimeline(i)}
                onHoverEnd={() => setActiveTimeline(null)}
                className="relative pl-12 pb-8 last:pb-0 group cursor-pointer"
              >
                {/* Dot */}
                <motion.div
                  className="absolute left-2.5 top-1 w-[14px] h-[14px] rounded-full border-2 border-accent/40 bg-background group-hover:bg-accent group-hover:border-accent transition-all duration-300 z-10"
                  animate={activeTimeline === i ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.4 }}
                />

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="font-serif text-lg font-light text-accent/60 group-hover:text-accent transition-colors duration-300 flex-shrink-0">
                    {item.year}
                  </span>
                  <div className="bg-card/50 rounded-lg p-3 border border-border/15 group-hover:border-accent/20 group-hover:bg-card transition-all duration-300 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <item.icon className="w-3.5 h-3.5 text-accent/50 group-hover:text-accent transition-colors" />
                      <h3 className="font-serif text-sm font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground pl-5.5">{item.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.15em] uppercase text-accent border border-accent/20 px-5 py-2.5 rounded-full hover:bg-accent/10 hover:border-accent/40 transition-all duration-300 group"
            >
              View Achievements
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
