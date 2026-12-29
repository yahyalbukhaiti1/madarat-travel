import {
  Landmark,
  Plane,
  Globe,
  Bus,
  Palmtree,
  Headphones,
  Compass,
} from "lucide-react";

export function ServiceIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "landmark":
      return <Landmark className={className} />;
    case "plane":
      return <Plane className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "bus":
      return <Bus className={className} />;
    case "palmtree":
      return <Palmtree className={className} />;
    case "headphones":
      return <Headphones className={className} />;
    default:
      return <Compass className={className} />;
  }
}
