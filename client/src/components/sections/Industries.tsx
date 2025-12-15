import { Building2, ShoppingBag, Factory, Laptop, Briefcase, Globe2, Zap } from "lucide-react";

const industries = [
  { name: "Technology & Software", icon: Laptop },
  { name: "Startups & Scale-ups", icon: Zap },
  { name: "Professional Services", icon: Briefcase },
  { name: "E-commerce & Retail", icon: ShoppingBag },
  { name: "Manufacturing", icon: Factory },
  { name: "Global Enterprises", icon: Globe2 },
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Industries We Serve</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Deep expertise across diverse sectors, helping businesses of all sizes scale efficiently.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {industries.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-4 hover:bg-white/5 rounded-xl transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-secondary" />
              </div>
              <span className="text-center font-medium text-sm md:text-base">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
