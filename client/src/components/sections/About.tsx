import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import aboutImg from "@assets/generated_images/modern_office_architecture_abstract.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={aboutImg} 
                alt="Modern Office Architecture" 
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            </div>
            {/* Decoratve elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-6">
              About AIRLEAP
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              AIRLEAP Global Consulting partners with organizations to build efficient, compliant, and insight-driven Finance, Accounting, HR, and Compliance operations.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              With more than two decades of deep global experience, we blend financial precision, process discipline, and people excellence — enabling businesses to operate confidently and scale sustainably.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Strategic Advisory</h4>
                  <p className="text-sm text-muted-foreground">Supporting CFOs, founders, and business leaders with high-level insights.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">India-US Alliance</h4>
                  <p className="text-sm text-muted-foreground">Strengthening cross-border compliance and operational execution.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Process Discipline</h4>
                  <p className="text-sm text-muted-foreground">Reengineering workflows for speed, accuracy, and scalability.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
