import { motion } from "framer-motion";
import { FileSpreadsheet, AlertTriangle, BarChart3, MessageSquare } from "lucide-react";

const features = [
  {
    icon: FileSpreadsheet,
    title: "Smart CSV Parsing",
    description: "Upload bank statements and instantly parse transactions with intelligent categorization",
    gradient: "from-primary to-primary-glow",
  },
  {
    icon: AlertTriangle,
    title: "Anomaly Detection",
    description: "Get real-time alerts for unusual spending patterns and potential overspending",
    gradient: "from-destructive to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Budget Planner",
    description: "AI-powered budget recommendations based on your spending habits and financial goals",
    gradient: "from-accent to-purple-500",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    description: "Chat with your personal financial coach for tailored advice and actionable insights",
    gradient: "from-secondary to-blue-500",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-foreground">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to take control of your finances in one intelligent platform
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-8 rounded-3xl space-y-4 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 blur-xl`} />
              </div>

              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} p-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-full h-full text-white" />
              </div>

              {/* Content */}
              <div className="relative space-y-2">
                <h3 className="text-xl font-heading font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
