import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const leaders = [
  {
    name: "Anita Aggarwal",
    role: "Founder & CEO",
    bio: "Experienced global executive with over two decades of leadership across Finance, Accounting, HR, Legal, and Operations, enabling efficiency and business impact."
  },
  {
    name: "Tech Advisor",
    role: "Chief Technology Advisor",
    bio: "Technology leader with two decades of experience across communication, fintech, and gaming—building large-scale enterprise SaaS products."
  },
  {
    name: "Strategic Partner",
    role: "Strategic Finance Partner (US & SE Asia)",
    bio: "Finance and strategy leader with 15+ years across the U.S. and Southeast Asia—driving audit-ready global finance operations and scalable growth."
  }
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Leadership Team</h2>
          <p className="text-muted-foreground">Guided by decades of global expertise.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-8 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-6 border-4 border-white shadow-lg">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xl font-bold">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold text-foreground mb-1">{leader.name}</h3>
                <p className="text-sm font-semibold text-secondary mb-4 uppercase tracking-wider">{leader.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {leader.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
