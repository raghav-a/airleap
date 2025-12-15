import { motion } from "framer-motion";
import { Target, Lightbulb, Heart, Shield, Award, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We operate with uncompromising honesty, transparency, and ethical responsibility in every engagement."
  },
  {
    icon: Heart,
    title: "Commitment",
    description: "We stay fully invested in every engagement, delivering with discipline, accountability, and strong ownership."
  },
  {
    icon: Target,
    title: "Precision",
    description: "We apply clear thinking, structured execution, and meticulous detail to ensure accuracy."
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We rethink processes, embrace technology, and design smarter, future-ready solutions."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We push beyond expectations, bringing high performance and quality to every decision."
  }
];

export default function Values() {
  return (
    <section id="values" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <h3 className="text-2xl font-bold font-heading text-primary mb-4 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-secondary" />
              Our Vision
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To empower organizations through financial clarity, process discipline, and people excellence — driving sustainable growth and trusted governance.
            </p>
          </div>
          
          <div className="bg-secondary/5 p-8 rounded-2xl border border-secondary/10">
            <h3 className="text-2xl font-bold font-heading text-primary mb-4 flex items-center gap-3">
              <Target className="w-6 h-6 text-secondary" />
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To deliver structured, technology-enabled, and insight-driven solutions in Finance, Accounting, HR, and Compliance — helping leaders make confident, data-backed decisions.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Core Values</h2>
          <p className="text-muted-foreground">The principles that guide every interaction and decision.</p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-lg transition-shadow bg-white text-center">
                <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-4 text-primary">
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-3">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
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
