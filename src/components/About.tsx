import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Target, Heart, Shield } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Bimbo Oyedotun
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over a decade of experience in financial consulting, Bimbo Oyedotun 
                has helped countless individuals and businesses transform their financial 
                futures through strategic planning and expert guidance.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Her approach combines deep industry knowledge with a genuine passion for 
                empowering clients to achieve their financial goals and build lasting wealth.
              </p>
              <Button 
                onClick={() => navigate("/about")}
                size="lg"
                className="group"
              >
                Read More About Me
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="grid gap-6 fade-in-up">
              <div className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                <Target className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Mission-Driven</h3>
                <p className="text-muted-foreground">
                  Dedicated to making financial success accessible and achievable for everyone.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                <Heart className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Client-Focused</h3>
                <p className="text-muted-foreground">
                  Every strategy is tailored to your unique needs, goals, and circumstances.
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                <Shield className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Trusted Advisor</h3>
                <p className="text-muted-foreground">
                  Building long-term relationships based on trust, integrity, and results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
