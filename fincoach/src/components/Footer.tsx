import { motion } from "framer-motion";
import { TrendingUp, Github, Mail, Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-heading font-bold text-foreground">
                FinTrack
              </span>
            </div>
            <p className="text-muted-foreground">
              Your Agentic Financial Coach AI — transforming transactions into actionable insights.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-heading font-bold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {["Features", "How it Works", "Demo"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase().replace(" ", "-"));
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Hackathon Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-heading font-bold text-foreground">Connect</h3>
            <div className="space-y-3">
              <a
                href="https://github.com/yourusername/fintrack"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="View FinTrack on GitHub"
              >
                <Github className="w-5 h-5" />
                <span>GitHub Repository</span>
              </a>
              <a
                href="mailto:contact@fintrack.demo"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Contact FinTrack team via email"
              >
                <Mail className="w-5 h-5" />
                <span>contact@fintrack.demo</span>
              </a>
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mt-4">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Hackathon 2025</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground"
        >
          <p>© 2025 FinTrack. Built for Hackathon 2025 — Local demo version.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
