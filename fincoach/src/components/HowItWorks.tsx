import { motion } from "framer-motion";
import { Upload, LineChart, MessageCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload CSV",
    description: "Simply drag and drop your bank statement CSV file to get started",
  },
  {
    number: "02",
    icon: LineChart,
    title: "Auto-analysis & Charts",
    description: "Our AI instantly processes your data and generates interactive visualizations",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Chat with AI",
    description: "Get personalized guidance and actionable recommendations from your AI coach",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-foreground">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with FinTrack in three simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting lines for desktop */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1">
            <div className="h-full bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="glass-card p-8 rounded-3xl space-y-6 text-center group hover:scale-105 transition-transform duration-300">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-heading font-bold text-white">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-card to-muted rounded-full flex items-center justify-center border border-border/50">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-heading font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
