import { ArrowRight, Mail, Phone, MapPin, Linkedin } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";

const Contact = () => {
  return (
    <PageLayout>
      <section className="pt-32 pb-24">
        <div className="section-container">
          <AnimatedSection>
            <span className="section-label">Get in Touch</span>
            <h1 className="section-title">
              Contact <em className="italic font-light">Me</em>
            </h1>
            <div className="divider mb-16" />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <AnimatedSection delay={0.1}>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-foreground/40 mt-1" />
                  <div>
                    <h3 className="font-serif text-sm font-light text-foreground mb-1">Email</h3>
                    <a href="mailto:tharunramesh543@gmail.com" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      tharunramesh543@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-foreground/40 mt-1" />
                  <div>
                    <h3 className="font-serif text-sm font-light text-foreground mb-1">Phone</h3>
                    <a href="tel:+917708413624" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      +91 7708413624
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Linkedin size={18} className="text-foreground/40 mt-1" />
                  <div>
                    <h3 className="font-serif text-sm font-light text-foreground mb-1">LinkedIn</h3>
                    <a
                      href="https://www.linkedin.com/in/tharunkumar-r-743b62271/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      tharunkumar-r
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-foreground/40 mt-1" />
                  <div>
                    <h3 className="font-serif text-sm font-light text-foreground mb-1">Location</h3>
                    <p className="text-xs text-muted-foreground">Ranipet, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.2}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = "mailto:tharunramesh543@gmail.com";
                }}
                className="space-y-6"
              >
                <div>
                  <label className="text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-border/40 pb-2 text-sm text-foreground focus:border-foreground/60 outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-border/40 pb-2 text-sm text-foreground focus:border-foreground/60 outline-none transition-colors"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-sans tracking-[0.15em] uppercase text-muted-foreground block mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-b border-border/40 pb-2 text-sm text-foreground focus:border-foreground/60 outline-none transition-colors resize-none"
                    placeholder="Your message"
                  />
                </div>
                <button type="submit" className="btn-primary mt-4">
                  Send Message
                  <ArrowRight size={14} />
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
