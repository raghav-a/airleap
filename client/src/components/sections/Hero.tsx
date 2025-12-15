import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroBg from "@assets/generated_images/modern_corporate_finance_abstract_background.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Corporate Finance Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Strategic Advisory & Delivery Partner
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary leading-[1.1] mb-6">
              Transforming <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Global Operations
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              We build efficient, compliant, and insight-driven Finance, HR, and Compliance operations for growing enterprises across India and the US.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full h-12 px-8 text-base shadow-lg shadow-primary/20">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full h-12 px-8 text-base border-primary/20 hover:bg-primary/5 text-primary">
                Contact Us
              </Button>
            </div>

            <div className="mt-12 flex flex-col gap-3">
              <p className="text-sm font-semibold text-primary/80 uppercase tracking-wider">Trusted Excellence In</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" /> Finance Transformation
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" /> Virtual CFO
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" /> Global Compliance
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
