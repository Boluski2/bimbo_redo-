import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Linkedin, Twitter, Instagram, Facebook, Mail, MessageCircle } from "lucide-react";
import about_us_1 from "@/assets/about_us_1.jpeg";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`${isVisible ? "fade-in-up" : "opacity-0"}`}>
              <span className="px-4 py-2 bg-accent/20 backdrop-blur-sm border border-accent text-accent rounded-full text-sm font-medium inline-block mb-6">
                About Bimbo Oyedotun
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                Your Trusted Partner in <span className="text-accent">Financial Success</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 leading-relaxed mb-8">
                Dedicated to empowering individuals and businesses to achieve their financial goals 
                through expert guidance, personalized strategies, and unwavering commitment to excellence.
              </p>
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6"
              >
                Work With Me
              </Button>
            </div>

            <div className={`${isVisible ? "fade-in" : "opacity-0"}`}>
              <div className="relative">
                <img
                  src={about_us_1}
                  alt="Bimbo Oyedotun"
                  className="rounded-2xl shadow-2xl w-full"
                />
                {/* <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl max-w-xs">
                  <p className="text-sm text-muted-foreground mb-2">Years of Experience</p>
                  <p className="text-4xl font-bold text-accent">10+</p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className={`mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
                My <span className="text-accent">Journey</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  With over a decade of experience in financial planning and wealth management, 
                  I've dedicated my career to helping individuals and families navigate the complex 
                  world of personal finance. My passion for empowering others financially stems from 
                  witnessing firsthand the transformative power of sound financial decisions.
                </p>
                
                <p>
                  After moving to Canada, I recognized the unique challenges newcomers and established 
                  residents face in understanding and optimizing their financial futures. This insight 
                  inspired me to create a practice focused on clear, accessible financial guidance that 
                  demystifies complex concepts and builds lasting confidence.
                </p>

                <p>
                  I specialize in holistic financial planning, combining investment advisory, retirement 
                  planning, and wealth-building strategies tailored to each client's unique circumstances. 
                  My approach is built on trust, transparency, and a genuine commitment to seeing my 
                  clients thrive.
                </p>

                <p>
                  Today, I'm proud to serve a diverse clientele across Canada, helping them achieve 
                  financial independence, secure their retirements, and build legacies that reflect 
                  their values. Every success story reinforces my belief that with the right guidance 
                  and strategy, financial freedom is within everyone's reach.
                </p>
              </div>
            </div>

            {/* Quote Section */}
            <div className={`bg-gradient-hero text-primary-foreground p-8 md:p-12 rounded-2xl mb-16 ${isVisible ? "scale-in" : "opacity-0"}`}>
              <div className="text-center">
                <svg className="w-16 h-16 text-accent mx-auto mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
                <blockquote className="text-2xl md:text-3xl font-medium mb-6 leading-relaxed">
                  "Financial freedom isn't about having everything—it's about knowing you have enough 
                  and the wisdom to manage it well."
                </blockquote>
                <p className="text-accent font-semibold">- Bimbo Oyedotun</p>
              </div>
            </div>

            {/* Core Values */}
            <div className={`${isVisible ? "fade-in" : "opacity-0"}`}>
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">
                My Core <span className="text-accent">Values</span>
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Integrity",
                    description: "I operate with complete transparency and always put my clients' best interests first."
                  },
                  {
                    title: "Excellence",
                    description: "Continuous learning and staying ahead of industry trends to provide top-tier advice."
                  },
                  {
                    title: "Empowerment",
                    description: "Educating clients to make informed decisions and take control of their financial futures."
                  },
                  {
                    title: "Personalization",
                    description: "Recognizing that every client's situation is unique and deserves customized solutions."
                  }
                ].map((value, index) => (
                  <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-lg text-foreground mb-2">{value.title}</h4>
                          <p className="text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Philosophy */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className={`border-border ${isVisible ? "slide-in-left" : "opacity-0"}`}>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Expertise & Credentials</h3>
                  <ul className="space-y-3">
                    {[
                      "Certified Financial Planner (CFP)",
                      "10+ Years Industry Experience",
                      "Specialized in Retirement Planning",
                      "Investment Advisory Certification",
                      "Wealth Management Expert",
                      "Continuous Professional Development"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className={`border-border ${isVisible ? "slide-in-right" : "opacity-0"}`}>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">My Philosophy</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      I believe that financial planning is not just about numbers it's about people, 
                      dreams, and the future you want to create.
                    </p>
                    <p>
                      My approach combines technical expertise with genuine care for your wellbeing. 
                      I take time to understand your goals, fears, and aspirations before crafting 
                      strategies that work for your unique situation.
                    </p>
                    <p>
                      Together, we'll build a financial roadmap that gives you peace of mind and 
                      confidence in your future.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Contact */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className={`text-4xl font-bold text-foreground mb-6 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
              Let's <span className="text-accent">Connect</span>
            </h2>
            <p className={`text-xl text-muted-foreground mb-12 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
              Follow me on social media for financial tips, market insights, and success stories
            </p>

            <div className={`flex justify-center gap-6 mb-12 ${isVisible ? "fade-in" : "opacity-0"}`}>
              <a
                href="https://www.linkedin.com/in/bimbo-oyedotun-407308121?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <Linkedin className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a>
              {/* <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <Twitter className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a> */}
              <a
                href="https://www.instagram.com/lumbus08?igsh=MTl2aXRrajJteXRqag=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <Instagram className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a>
              <a
                href="https://www.facebook.com/share/15gAwsDSs2/?mibextid=LQQJ4d"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <Facebook className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a>
              <a
                href="https://wa.me/16478238262"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <MessageCircle className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a>
              {/* <a
                href="mailto:contact@bimbooyedotun.com"
                className="w-14 h-14 rounded-full bg-primary hover:bg-accent transition-colors flex items-center justify-center group"
              >
                <Mail className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
              </a> */}
            </div>

            <Card className={`bg-gradient-hero text-primary-foreground border-0 ${isVisible ? "scale-in" : "opacity-0"}`}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Financial Future?</h3>
                <p className="text-primary-foreground/90 mb-6">
                  Let's work together to create a personalized financial strategy that aligns with your goals.
                </p>
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Schedule a Consultation
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;