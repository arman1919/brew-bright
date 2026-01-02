import { ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import heroCoffee from "@/assets/hero-coffee.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-teal-glow/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-teal-light/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left animate-slide-up">
            <span className="inline-block px-4 py-2 rounded-full bg-teal-glow/20 text-teal-light text-sm font-medium mb-6">
              Premium Takeaway Coffee
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="text-gradient">Brew A Cup</span>
              <br />
              <span className="text-foreground">Of Magic</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Whether you're searching for something new to warm your morning, seeking the perfect blend for your favorite brew, or exploring our artisan offerings – you've come to the right place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="xl">
                Explore Menu
              </Button>
              <Button variant="glass" size="xl">
                Our Story
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-teal-glow/20 blur-3xl rounded-full transform scale-75" />
              
              {/* Main Image */}
              <div className="relative animate-float">
                <img
                  src={heroCoffee}
                  alt="Premium iced coffee with coffee beans"
                  className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-cream/90 rounded-2xl shadow-xl flex items-center justify-center animate-float-delayed">
                <span className="text-2xl">☕</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-teal-glow/90 rounded-2xl shadow-xl flex items-center justify-center animate-float-slow">
                <span className="text-3xl">🫘</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-5 h-5 text-teal-glow" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
