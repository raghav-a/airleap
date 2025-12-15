import { Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function FounderNote() {
  return (
    <section className="py-24 bg-secondary/5 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-secondary/10 relative">
          <Quote className="absolute top-8 left-8 w-12 h-12 text-secondary/20" />
          
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-white shadow-lg">
              <AvatarFallback className="bg-primary text-white text-3xl font-heading">AA</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold font-heading text-primary mb-2">Founder's Note</h3>
              <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-6 italic font-serif">
                "Real business strength comes from precision — when every process, policy, and control framework works together to deliver clarity and confidence."
              </blockquote>
              
              <div>
                <p className="font-bold text-lg text-primary">Anita Aggarwal</p>
                <p className="text-sm text-muted-foreground">Founder & CEO</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Chartered Accountant • Finance & HR Transformation Expert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
