import { Car, Cog, Factory, Flame, Mountain, Pill, Utensils } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const industries = [
  {
    name: "Pharmaceuticals",
    requirement: "Oil-free Class 0 air & sterile filtration",
    icon: Pill,
  },
  {
    name: "Automotive",
    requirement: "High-uptime pneumatic & paint-shop air",
    icon: Car,
  },
  {
    name: "Food & Beverage",
    requirement: "Clean, dry ISO 8573-1 process air",
    icon: Utensils,
  },
  {
    name: "Textiles",
    requirement: "Continuous VSD screw for air-jet looms",
    icon: Factory,
  },
  {
    name: "CNC / Manufacturing",
    requirement: "Stable 7–10 Bar shop air & dryers",
    icon: Cog,
  },
  {
    name: "Mining & Quarrying",
    requirement: "Rugged high-pressure & portable duty",
    icon: Mountain,
  },
  {
    name: "Oil & Gas",
    requirement: "Heavy-duty boosters & process packages",
    icon: Flame,
  },
];

export default function IndustryShowcase() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {industries.map((item, i) => {
        const Icon = item.icon;
        return (
          <Reveal key={item.name} delay={i * 0.04}>
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-crimson/40 hover:shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-ink transition group-hover:bg-crimson group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-display text-xs font-semibold text-slate-300 transition group-hover:text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5">
                <h3 className="font-display text-lg font-semibold text-ink">{item.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.requirement}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

