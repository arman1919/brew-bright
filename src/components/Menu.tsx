import { Button } from "./ui/button";
import coffeeCold from "@/assets/coffee-cold.jpg";
import coffeeHot from "@/assets/coffee-hot.jpg";
import coffeeFrappe from "@/assets/coffee-frappe.jpg";
import teaIced from "@/assets/tea-iced.jpg";

const menuItems = [
  {
    image: coffeeCold,
    title: "Oleato",
    category: "Signature",
  },
  {
    image: coffeeHot,
    title: "Hot Coffees",
    category: "Classic",
  },
  {
    image: teaIced,
    title: "Hot Teas",
    category: "Tea Selection",
  },
  {
    image: coffeeFrappe,
    title: "Hot Drinks",
    category: "Specialty",
  },
  {
    image: coffeeFrappe,
    title: "Frappuccino",
    category: "Blended",
  },
  {
    image: coffeeCold,
    title: "Cold Coffees",
    category: "Refreshing",
  },
  {
    image: teaIced,
    title: "Iced Teas",
    category: "Tea Selection",
  },
  {
    image: coffeeHot,
    title: "Cold Drinks",
    category: "Refreshing",
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-gradient">Choose</span>{" "}
            <span className="text-foreground">Your Taste</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Explore our carefully curated selection of premium beverages
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {menuItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="group flex flex-col items-center text-center"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-square mb-4 rounded-full overflow-hidden border-4 border-border/30 group-hover:border-teal-glow/50 transition-all duration-300 group-hover:scale-105">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <span className="text-xs text-teal-light uppercase tracking-widest mb-1">
                {item.category}
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <Button variant="teal" size="sm" className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                Order Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
