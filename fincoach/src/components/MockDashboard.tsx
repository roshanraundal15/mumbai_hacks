import { motion } from "framer-motion";
import { TrendingUp, AlertCircle, Target, PiggyBank } from "lucide-react";
import dashboardImage from "@/assets/dashboard-mockup.png";

const MockDashboard = () => {
  const kpis = [
    { label: "Savings Rate", value: "23%", icon: PiggyBank, color: "text-primary" },
    { label: "Overspend Alerts", value: "2", icon: AlertCircle, color: "text-destructive" },
    { label: "Monthly Target", value: "$2,400", icon: Target, color: "text-accent" },
  ];

  const recommendations = [
    "Reduce dining out by 15% to save $180/month",
    "Set up auto-savings of $200 each payday",
    "Consider switching to annual subscriptions",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Main dashboard card */}
      <div className="glass-card p-8 rounded-3xl space-y-6 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl" />
        
        {/* KPI Chips */}
        <div className="grid grid-cols-3 gap-3 relative z-10">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="glass-card p-4 rounded-xl space-y-2"
            >
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              <div className="text-2xl font-heading font-bold text-foreground">
                {kpi.value}
              </div>
              <div className="text-xs text-muted-foreground">{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Chart visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative rounded-2xl overflow-hidden border border-glass-border"
        >
          <img
            src={dashboardImage}
            alt="Financial dashboard showing expense trends, category spending charts, and budget analytics"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3 relative z-10"
        >
          <div className="flex items-center gap-2 text-sm font-heading font-semibold text-foreground">
            <TrendingUp className="w-4 h-4 text-primary" />
            Top Recommendations
          </div>
          {recommendations.slice(0, 2).map((rec, index) => (
            <div
              key={index}
              className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/50"
            >
              {rec}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating accent */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -left-6 w-24 h-24 bg-accent/30 rounded-full blur-2xl"
      />
    </motion.div>
  );
};

export default MockDashboard;
