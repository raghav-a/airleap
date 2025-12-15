import { motion } from "framer-motion";
import { 
  BarChart3, 
  Cpu, 
  PieChart, 
  TrendingUp, 
  BookOpenCheck, 
  ShieldCheck, 
  Users, 
  Globe 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: BarChart3,
    title: "Finance Transformation",
    description: "Reengineer finance using automation, analytics, and best-practice workflows for a faster, smarter function."
  },
  {
    icon: Cpu,
    title: "ERP, Digital & Automation",
    description: "Modernise finance and operations through ERP, digital tools, and automation implementation."
  },
  {
    icon: PieChart,
    title: "FP&A & Business Insights",
    description: "Elevate FP&A to a strategic partner delivering insights, transparency, and forward-looking analysis."
  },
  {
    icon: TrendingUp,
    title: "Strategic Finance Office",
    description: "Virtual CFO services providing financial leadership, stability, and long-term performance strategies."
  },
  {
    icon: BookOpenCheck,
    title: "Managed F&A Operations",
    description: "End-to-end accounting, monthly close, reconciliations, and reporting to keep books audit-ready."
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Regulatory",
    description: "End-to-end management across GST, Income Tax, TDS, and Company Law ensuring zero penalties."
  },
  {
    icon: Users,
    title: "HR Advisory & Talent",
    description: "Strategic HR solutions and talent acquisition to build high-performing teams."
  },
  {
    icon: Globe,
    title: "Cross-border Support",
    description: "Specialized India-US professional alliance strengthening cross-border compliance and reporting."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">
            Core Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Delivering end-to-end finance, digital, and HR solutions that help businesses scale with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/5 group-hover:bg-secondary/10 flex items-center justify-center mb-4 transition-colors">
                    <service.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
