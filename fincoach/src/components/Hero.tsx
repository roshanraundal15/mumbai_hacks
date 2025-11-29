import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import MockDashboard from "./MockDashboard";

const Hero = () => {
  const handleGetStarted = () => {
    window.location.href = "http://localhost:8501/";
  };

  const handleAIAssistant = () => {
    window.location.href = "http://localhost:5173/";
  };

  const handleInvestmentPlans = () => {
    window.location.href = "http://localhost:5174/";
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -80, 0],
            y: [0, 80, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Hackathon 2025 Winner
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight">
                <span className="text-gradient">Agentic Financial Coach AI</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-foreground/90">
                Turn Transactions into Action
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Upload your statement. Detect overspend. Get a personalized budget & AI assistant.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGetStarted}
                aria-label="Get Started with FinTrack Analysis"
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-heading font-bold text-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span className="relative z-10">Get Started</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAIAssistant}
                aria-label="Open AI Personal Assistant Chatbot"
                className="px-8 py-4 border-2 border-accent text-accent font-heading font-bold text-lg rounded-2xl hover:bg-accent/10 transition-all duration-300 flex items-center justify-center gap-2 glow-accent"
              >
                <Sparkles className="w-5 h-5" />
                <span>AI Personal Assistant</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleInvestmentPlans}
                aria-label="View Investment Plans"
                className="px-8 py-4 border-2 border-secondary text-secondary font-heading font-bold text-lg rounded-2xl hover:bg-secondary/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Investment Plans</span>
              </motion.button>
            </div>

            {/* Microcopy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-muted-foreground"
            >
              No signup required. Local demo — runs on your machine.
            </motion.p>
          </motion.div>

          {/* Right: Mock Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <MockDashboard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
