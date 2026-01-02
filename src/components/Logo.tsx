import { Coffee } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-glow to-teal-light flex items-center justify-center shadow-lg shadow-teal-glow/30">
          <Coffee className="w-5 h-5 text-ocean-deep" strokeWidth={2.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cream rounded-full animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="font-display text-xl font-bold tracking-tight text-foreground leading-none">
          DRIFT
        </span>
        <span className="font-display text-xl font-bold tracking-tight text-teal-glow leading-none">
          BEAN
        </span>
      </div>
    </div>
  );
};

export default Logo;
