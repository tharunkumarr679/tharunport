import { ReactNode } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AnimatedBackground from "./AnimatedBackground";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col relative">
    <AnimatedBackground />
    <Navbar />
    <motion.main
      className="flex-1 relative z-10"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
    <Footer />
  </div>
);

export default PageLayout;
