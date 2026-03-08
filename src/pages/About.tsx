import { motion } from "framer-motion";
import { GraduationCap, Rocket, Brain, Code, Award, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import tarunImg from "@/assets/tarun.jpg";

const skills = [
  { icon: Rocket, title: "Rocket Science", desc: "4-year specialization in rocket technology under Padma Shri Dr. A. Sivathanu Pillai" },
  { icon: Brain, title: "Artificial Intelligence", desc: "Multiple AI/ML projects including 'Power Pulse' recognized by Naan Mudhalvan & AICTE" },
  { icon: Code, title: "Full-Stack Development", desc: "Building modern web applications with cutting-edge technologies" },
  { icon: GraduationCap, title: "BE CSE (AI & ML)", desc: "Specializing in Computer Science with Artificial Intelligence & Machine Learning" },
  { icon: Award, title: "5 World Records", desc: "Guinness, World Book, Indian Book, Assist, and Asian Book of Records" },
  { icon: Globe, title: "International Recognition", desc: "Featured by BBC News and recognized globally for space research" },
];

const timeline = [
  { year: "2021", event: "Young Scientist Award", org: "Tamil Nadu Science Forum & Rotary Club", type: "award" },
  { year: "2022", event: "India's First Femto Satellite", org: "Space Zone India — 5 World Records", type: "milestone" },
  { year: "2023", event: "India's First Hybrid Rocket", org: "Dr. APJ Abdul Kalam SLV Mission", type: "milestone" },
  { year: "2024", event: "Power Pulse AI Project", org: "Recognized by Naan Mudhalvan & AICTE", type: "project" },
];

const About = () => (
  <PageLayout>
    {/* Hero banner */}
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="floating-orb w-[400px] h-[400px] -top-40 -right-40 opacity-30" />
      <div className="section-container relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">Who I Am</span>
          <h1 className="font-heading text-5xl sm:text-7xl font-bold text-foreground mt-3">
            About <span className="gradient-text">Me</span>
          </h1>
          <div className="glow-line w-20 mt-4" />
        </motion.div>
      </div>
    </section>

    {/* Bio section */}
    <section className="py-16">
      <div className="section-container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-30" style={{ background: "radial-gradient(circle, hsl(200 100% 50% / 0.15), transparent 70%)" }} />
              <img
                src={tarunImg}
                alt="TharunKumar R"
                className="w-full max-w-sm rounded-2xl border border-primary/20"
                style={{ boxShadow: "var(--shadow-glow)" }}
              />
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-primary/40 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-primary/40 rounded-br-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="hero-badge mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              BE.CSE (AI & ML)
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Mr. R. TharunKumar
            </h2>
            <p className="font-display text-xs tracking-[0.2em] text-primary uppercase mb-8">
              Young Scientist • Rocket Science Student
            </p>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                I have completed a 4-year specialization in rocket technology, trained under 
                Padma Shri, Padma Bhushan <span className="text-foreground font-medium">Dr. A. Sivathanu Pillai</span>, 
                a renowned ISRO scientist. I have led India's first Femto Satellite program, earning five prestigious 
                global recognitions, including <span className="text-primary font-medium">Guinness World Records</span> and 
                Asian Book of Records, and developed India's first hybrid rocket under the 
                Dr. A.P.J. Abdul Kalam SLV Mission.
              </p>
              <p>
                Alongside my aerospace achievements, I have worked on multiple Artificial Intelligence 
                projects, including the 'Power Pulse' project, recently recognized by Naan Mudhalvan 
                and AICTE. Skilled in AI, Machine Learning, and Full-Stack Development, I aim to 
                combine technology and innovation to create impactful solutions for the future of 
                space exploration and advanced computing.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Skills grid */}
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="section-container relative">
        <AnimatedSection className="text-center mb-14">
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">Expertise</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3">
            Areas of <span className="gradient-text">Excellence</span>
          </h2>
          <div className="glow-line w-16 mx-auto mt-4" />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="premium-card p-7 group"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-primary/20 bg-primary/5 group-hover:bg-primary/10 transition-all duration-500 mb-5">
                <skill.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-display text-sm font-bold tracking-wider text-foreground mb-2">{skill.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20">
      <div className="section-container">
        <AnimatedSection className="text-center mb-14">
          <span className="font-display text-xs tracking-[0.3em] text-primary uppercase">Milestones</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3">
            My <span className="gradient-text">Journey</span>
          </h2>
          <div className="glow-line w-16 mx-auto mt-4" />
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-6 sm:gap-8 relative group"
            >
              <div className="flex flex-col items-center">
                <div className="glow-dot flex-shrink-0 group-hover:scale-150 transition-transform duration-500" />
                {i < timeline.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-primary/30 to-transparent" />
                )}
              </div>
              <div className="pb-12">
                <span className="font-display text-xs tracking-[0.2em] text-primary">{item.year}</span>
                <h3 className="font-heading text-xl font-bold text-foreground mt-1">{item.event}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.org}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/achievements" className="ghost-button">
            See All Achievements <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default About;
