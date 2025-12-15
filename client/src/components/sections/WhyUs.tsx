import { Check, Globe, Shield, Zap, BarChart } from "lucide-react";

const reasons = [
  {
    title: "Decades of Experience",
    description: "Built on rich cross-industry knowledge ensuring practical, impactful solutions.",
    icon: BarChart
  },
  {
    title: "Unwavering Ethics",
    description: "Deep commitment to integrity and a client-first mindset in every engagement.",
    icon: Shield
  },
  {
    title: "Global Delivery",
    description: "Seamless India–US collaboration combining cost efficiency with high-touch service.",
    icon: Globe
  },
  {
    title: "Tech-Driven",
    description: "Leveraging automation and smart tools to future-proof your operations.",
    icon: Zap
  },
  {
    title: "Precision & Accountability",
    description: "Every project executed with disciplined rigor and transparent governance.",
    icon: Check
  }
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-6">
              Why AIRLEAP?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              At AIRLEAP, we don’t just deliver services — we build future-ready organizations grounded in deep expertise and unwavering ethics.
            </p>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </div>

          <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <div key={index} className="flex gap-4 items-start group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-2">{reason.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
