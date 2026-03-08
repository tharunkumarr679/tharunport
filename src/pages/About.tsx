import { motion } from "framer-motion";
import { GraduationCap, Rocket, Brain, Code } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import tarunImg from "@/assets/tarun.jpg";

const skills = [
  { icon: Rocket, title: "Rocket Science", desc: "4-year specialization in rocket technology under Dr. A. Sivathanu Pillai" },
  { icon: Brain, title: "Artificial Intelligence", desc: "AI/ML projects including 'Power Pulse' recognized by AICTE" },
  { icon: Code, title: "Full-Stack Dev", desc: "Web development with modern frameworks and technologies" },
  { icon: GraduationCap, title: "BE CSE (AI & ML)", desc: "Specializing in Computer Science with AI & Machine Learning" },
];

const timeline = [
  { year: "2021", event: "Young Scientist Award — Tamil Nadu Science Forum" },
  { year: "2022", event: "India's First Femto Satellite — 5 World Records" },
  { year: "2023", event: "India's First Hybrid Rocket — Dr. APJ Abdul Kalam SLV Mission" },
  { year: "2024", event: "'Power Pulse' AI Project — Recognized by Naan Mudhalvan & AICTE" },
];

const About = () => (
  <PageLayout>
    <section className="py-24">
      <div className="section-container">
        {/* Hero */}
        <div className="grid lg:grid-cols-5 gap-12 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative">
              <img
                src={tarunImg}
                alt="TharunKumar R"
                className="w-full max-w-sm rounded-2xl border border-border/50"
                style={{ boxShadow: "var(--shadow-glow)" }}
              />
              <div className="absolute -inset-2 rounded-2xl bg-primary/5 -z-10 blur-xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">
              <span className="gradient-text">About Me</span>
            </h1>
            <div className="line-accent w-20 mb-6" />
            <h2 className="text-xl font-display font-semibold text-foreground mb-1">
              Mr. R. TharunKumar — BE.CSE (AI & ML)
            </h2>
            <h3 className="text-base font-display text-primary mb-6">
              Young Scientist • Rocket Science Student
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6 font-body text-base">
              I have completed a 4-year specialization in rocket technology, trained under 
              Padma Shri, Padma Bhushan Dr. A. Sivathanu Pillai, a renowned ISRO scientist. 
              I have led India's first Femto Satellite program, earning five prestigious global 
              recognitions, including Guinness World Records and Asian Book of Records, and 
              developed India's first hybrid rocket under the Dr. A.P.J. Abdul Kalam SLV Mission.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body text-base">
              Alongside my aerospace achievements, I have worked on multiple Artificial Intelligence 
              projects, including the 'Power Pulse' project, recently recognized by Naan Mudhalvan 
              and AICTE. Skilled in AI, Machine Learning, and Full-Stack Development, I aim to 
              combine technology and innovation to create impactful solutions for the future of 
              space exploration and advanced computing.
            </p>
          </motion.div>
        </div>

        {/* Skills */}
        <AnimatedSection className="mb-20">
          <h2 className="text-3xl font-display font-bold text-center mb-2">
            <span className="gradient-text">Areas of Expertise</span>
          </h2>
          <div className="line-accent w-16 mx-auto mb-10" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card hover-glow p-6 group"
              >
                <skill.icon size={28} className="text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-display font-semibold text-foreground mb-2">{skill.title}</h3>
                <p className="text-sm text-muted-foreground">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <AnimatedSection>
          <h2 className="text-3xl font-display font-bold text-center mb-2">
            <span className="gradient-text">Journey</span>
          </h2>
          <div className="line-accent w-16 mx-auto mb-10" />
          <div className="max-w-2xl mx-auto space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 relative"
              >
                {/* Line */}
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary border-2 border-primary/30 shadow-[0_0_10px_hsl(var(--primary)/0.5)]" />
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border/50" />}
                </div>
                <div className="pb-10">
                  <span className="text-xs font-display text-primary tracking-wider">{item.year}</span>
                  <p className="text-foreground font-display font-medium mt-1">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  </PageLayout>
);

export default About;
