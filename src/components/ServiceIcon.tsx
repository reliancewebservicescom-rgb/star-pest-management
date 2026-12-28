import {
  BedDouble,
  Bird,
  Bug,
  Droplets,
  FlaskConical,
  Home,
  Layers,
  Moon,
  Mouse,
  ShieldPlus,
  Sparkles,
  Trees,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "shield-plus":
      return <ShieldPlus className={className} />;
    case "bug":
      return <Bug className={className} />;
    case "bed-double":
      return <BedDouble className={className} />;
    case "mouse":
      return <Mouse className={className} />;
    case "droplets":
      return <Droplets className={className} />;
    case "home":
      return <Home className={className} />;
    case "trees":
      return <Trees className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "moon":
      return <Moon className={className} />;
    case "flask-conical":
      return <FlaskConical className={className} />;
    case "bird":
      return <Bird className={className} />;
    case "layers":
    default:
      return <Layers className={className} />;
  }
}
