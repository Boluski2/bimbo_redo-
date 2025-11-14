import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Evans Nwamadi",
    text: "Thank you, Bimbo, for your exceptional service, professionalism, and unwavering support. Your expertise and care have made insurance simple and stress-free. Grateful for your dedication and always being just a call away!",
  },
  {
    name: "Cynthia",
    text: "Bimbo patiently explained everything, helping me set up my future for success. She guided me to create a solid investment and retirement plan, ensuring financial security. From unresponsive advisors to Bimbo's clear, reassuring guidance, I feel confident about my financial future now.",
  },
  {
    name: "Rotimi",
    text: "Coming into Canada, I was confused on how I grow my finance and not be living daily. I met Bimbo and she became my financially sound bud. Her advisor and guidance led me to understanding how to manage my income and have adequate income to take care of my daily needs.",
  },
];

const Testimonials = () => {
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
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 bg-secondary/30"
    >
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Real People, <span className="text-accent">Real Results</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            See what our clients have to say about their journey to financial success
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card border-border ${
                isVisible ? "fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardContent className="p-8">
                <Quote className="w-12 h-12 text-accent mb-4 opacity-50" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center mr-3">
                    <span className="text-accent-foreground font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">Valued Client</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
