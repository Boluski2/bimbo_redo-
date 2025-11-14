import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, PiggyBank, Shield, DollarSign, Target, LineChart } from "lucide-react";
import servicePlanning from "@/assets/service-planning.jpg";
import serviceInvestment from "@/assets/service-investment.jpg";
import serviceLegacy from "@/assets/service-legacy.jpg";

const services = [
  {
    icon: TrendingUp,
    title: "Financial Empowerment Strategies",
    description: "Take charge of your finances and shape your future with our clear guidance and practical financial plans. We empower individuals and families to make smart financial decisions, fostering confidence, independence, and lasting security.",
    image: servicePlanning,
  },
  {
    icon: DollarSign,
    title: "Lifestyle & Income Optimization",
    description: "Did you know you can design the life you want with smart strategies to grow your income and reduce financial stress? We help you balance earning and spending, paving the way for a life of freedom and fulfillment.",
    image: serviceInvestment,
  },
  {
    icon: LineChart,
    title: "Passive Wealth Growth Solutions",
    description: "We empower you to grow your wealth through smart, hands-free strategies such as dividends, real estate, and index funds. Let your money work for you, so you can focus on living the life you deserve.",
    image: serviceLegacy,
  },
  {
    icon: Shield,
    title: "Legacy & Retirement Planning",
    description: "Are you worried about retirement? Let us help you design a retirement plan and build a legacy that reflects your values. Our strategies focus on growing your savings, securing your income, and preserving what matters most.",
    image: servicePlanning,
  },
  {
    icon: Target,
    title: "Strategic Cash Flow Management",
    description: "Managing your finances and optimizing cash flow while embracing growth opportunities can be challenging. Our Cash Flow Management tool is designed to help you achieve stability and peace of mind for both personal and business finances.",
    image: serviceInvestment,
  },
  {
    icon: PiggyBank,
    title: "Tailored Wealth-Building Solutions",
    description: "Unlock sustainable growth with tailored solutions designed to meet your goals. Whether you're saving for retirement or building a lasting legacy, we create plans that align with your aspirations and set you on the path to success.",
    image: serviceLegacy,
  },
];

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            We've Got You <span className="text-accent">Covered</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to your unique needs and goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border overflow-hidden ${
                isVisible ? "fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-accent p-3 rounded-lg">
                  <service.icon className="w-6 h-6 text-accent-foreground" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
