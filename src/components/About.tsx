import { Coffee, Leaf, Heart, Award } from "lucide-react";
import { Button } from "./ui/button";

const features = [
  {
    icon: Coffee,
    title: "Artisan Roasted",
    description: "Small-batch roasted daily for maximum freshness",
  },
  {
    icon: Leaf,
    title: "Sustainably Sourced",
    description: "Ethically sourced beans from premium farms",
  },
  {
    icon: Heart,
    title: "Crafted With Love",
    description: "Every cup made with passion by expert baristas",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in coffee quality",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[600px] bg-teal-glow/5 rounded-l-[100px] blur-sm" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cream/10 text-cream text-sm font-medium mb-6">
            About Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-gradient">Perfectly Balanced</span>
            <br />
            <span className="text-foreground">Coffee Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our results show that people are naturally consuming the amount of coffee 
            that allows them to maintain their optimal level of caffeine to get that 
            good morning feeling without becoming jittery.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-teal-glow to-teal-light flex items-center justify-center group-hover:shadow-lg group-hover:shadow-teal-glow/30 transition-shadow">
                <feature.icon className="w-7 h-7 text-ocean-deep" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg">
            Read More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;
