import { Thermometer, Snowflake, Wind, Bean, CupSoda, Blend } from "lucide-react";

const categories = [
  {
    icon: Thermometer,
    title: "Cold Coffee",
    description: "Ice coffee served either already chilled or hot but with the right amount of ice",
  },
  {
    icon: CupSoda,
    title: "Cappuccino",
    description: "An espresso-based coffee drink with the addition of foamed milk, heated to 65 degrees",
  },
  {
    icon: Bean,
    title: "Grinder",
    description: "A hand-held device for grinding plants in a filter holder for a coffee machine",
  },
  {
    icon: Blend,
    title: "Machine",
    description: "Device for automatically preparing coffee from the prepared product",
  },
  {
    icon: Wind,
    title: "Coffee Bag",
    description: "The ground coffee is packaged in special coffee bags for convenient storage",
  },
  {
    icon: Snowflake,
    title: "Coffee Pot",
    description: "Displaced by water pressure from the lower reservoir to the upper compartment",
  },
];

const Categories = () => {
  return (
    <section className="py-20 lg:py-32 relative">
      {/* Section Title Bar */}
      <div className="relative mb-16">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-teal-glow/50 to-transparent" />
        </div>
        <div className="relative flex justify-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-center bg-background px-8 py-2">
            <span className="text-gradient">All Kinds Of</span>{" "}
            <span className="text-foreground">Premium Coffee</span>
          </h2>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              className="group relative p-6 lg:p-8 rounded-3xl glass-card hover:bg-card/60 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cream/20 to-cream/10 flex items-center justify-center flex-shrink-0 group-hover:from-teal-glow/30 group-hover:to-teal-light/20 transition-all">
                  <category.icon className="w-6 h-6 text-cream group-hover:text-teal-light transition-colors" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-teal-light transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
