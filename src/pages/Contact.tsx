import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "tharunramesh543@gmail.com",
    href: "mailto:tharunramesh543@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 7708413624",
    href: "tel:+917708413624",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "tharunkumar-r",
    href: "https://www.linkedin.com/in/tharunkumar-r-743b62271/",
    external: true,
  },
  {
    icon: Globe,
    title: "Portfolio",
    value: "tharunkumar-port.web.app",
    href: "https://tharunkumar-port.web.app",
    external: true,
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Ranipet, Tamil Nadu, India",
  },
];

const Contact = () => {
  return (
    <PageLayout>
      {/* Hero Banner */}
      <section className="relative pt-20 sm:pt-28 pb-10 sm:pb-16 border-b border-border/20">
        <div className="section-container">
          <AnimatedSection>
            <span className="section-label text-[7px] sm:text-xs">Get in Touch</span>
            <h1 className="font-serif text-base sm:text-3xl lg:text-4xl font-light text-foreground leading-tight">
              Contact <em className="italic font-light">Me</em>
            </h1>
            <p className="text-[9px] sm:text-xs text-muted-foreground max-w-md mt-2 sm:mt-4 leading-relaxed">
              Feel free to reach out for collaborations, research opportunities, or just a friendly conversation about science and technology.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="py-10 sm:py-20">
        <div className="section-container">
          <div className="grid md:grid-cols-5 gap-8 sm:gap-16">
            {/* Left: Contact Info */}
            <div className="md:col-span-2 space-y-6 sm:space-y-10">
              <AnimatedSection delay={0.1}>
                <h2 className="font-serif text-sm sm:text-lg font-light text-foreground mb-4 sm:mb-8">
                  Contact <em className="italic">Details</em>
                </h2>
              </AnimatedSection>

              {contactInfo.map((item, i) => (
                <AnimatedSection key={i} delay={0.15 + i * 0.08}>
                  <div className="flex items-start gap-3 sm:gap-4 group">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center border border-border/30 group-hover:border-foreground/30 transition-colors">
                      <item.icon size={12} className="sm:hidden text-foreground/40 group-hover:text-foreground/70 transition-colors" />
                      <item.icon size={14} className="hidden sm:block text-foreground/40 group-hover:text-foreground/70 transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground mb-0.5 sm:mb-1">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="text-[10px] sm:text-xs text-foreground/70 hover:text-foreground transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[10px] sm:text-xs text-foreground/70">{item.value}</p>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}

              {/* Availability */}
              <AnimatedSection delay={0.6}>
                <div className="border border-border/20 p-4 sm:p-6 mt-4 sm:mt-6">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500/80 animate-pulse" />
                    <span className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground">
                      Available for Opportunities
                    </span>
                  </div>
                  <p className="text-[9px] sm:text-[11px] text-muted-foreground leading-relaxed">
                    Currently open to research collaborations, internships, and innovative projects in AI, Rocketry & Satellite Science.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Contact Form */}
            <div className="md:col-span-3">
              <AnimatedSection delay={0.2}>
                <h2 className="font-serif text-sm sm:text-lg font-light text-foreground mb-4 sm:mb-8">
                  Send a <em className="italic">Message</em>
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target as HTMLFormElement;
                    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value;
                    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
                    const subject = (form.elements.namedItem("subject") as HTMLInputElement)?.value;
                    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value;
                    window.location.href = `mailto:tharunramesh543@gmail.com?subject=${encodeURIComponent(subject || "Contact from Portfolio")}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
                  }}
                  className="space-y-5 sm:space-y-8"
                >
                  <div className="grid sm:grid-cols-2 gap-5 sm:gap-8">
                    <div>
                      <label className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2 sm:mb-3">
                        Name
                      </label>
                      <input
                        name="name"
                        type="text"
                        required
                        className="w-full bg-transparent border-b border-border/40 pb-2 sm:pb-3 text-[11px] sm:text-sm text-foreground focus:border-foreground/60 outline-none transition-colors placeholder:text-muted-foreground/40"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2 sm:mb-3">
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        className="w-full bg-transparent border-b border-border/40 pb-2 sm:pb-3 text-[11px] sm:text-sm text-foreground focus:border-foreground/60 outline-none transition-colors placeholder:text-muted-foreground/40"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2 sm:mb-3">
                      Subject
                    </label>
                    <input
                      name="subject"
                      type="text"
                      className="w-full bg-transparent border-b border-border/40 pb-2 sm:pb-3 text-[11px] sm:text-sm text-foreground focus:border-foreground/60 outline-none transition-colors placeholder:text-muted-foreground/40"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="text-[8px] sm:text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2 sm:mb-3">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      className="w-full bg-transparent border-b border-border/40 pb-2 sm:pb-3 text-[11px] sm:text-sm text-foreground focus:border-foreground/60 outline-none transition-colors resize-none placeholder:text-muted-foreground/40"
                      placeholder="Write your message here..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ x: 4 }}
                    className="btn-primary mt-1 sm:mt-2 text-[9px] sm:text-xs px-5 sm:px-8 py-2.5 sm:py-4"
                  >
                    Send Message
                    <ArrowRight size={12} />
                  </motion.button>
                </form>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Connect Strip */}
      <section className="border-t border-border/20 py-8 sm:py-16">
        <div className="section-container">
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
              <div>
                <h3 className="font-serif text-xs sm:text-sm font-light text-foreground">Prefer a quick connect?</h3>
                <p className="text-[8px] sm:text-[10px] text-muted-foreground mt-1">Reach out directly via email or LinkedIn</p>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <a href="mailto:tharunramesh543@gmail.com" className="btn-primary text-[9px] sm:text-xs px-4 sm:px-8 py-2 sm:py-4">
                  Email Me <ArrowRight size={10} />
                </a>
                <a
                  href="https://www.linkedin.com/in/tharunkumar-r-743b62271/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-[9px] sm:text-xs px-4 sm:px-8 py-2 sm:py-4"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
