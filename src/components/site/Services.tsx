import {
  Flame, ShieldAlert, Wrench, GraduationCap, Siren, HardHat, Droplets, Lightbulb,
} from "lucide-react";
import imgExt from "@/assets/svc-extinguisher.jpg";
import imgRefill from "@/assets/svc-refill.jpg";
import imgFm from "@/assets/svc-fm200.jpg";
import imgHyd from "@/assets/svc-hydrant.jpg";
import imgAlarm from "@/assets/svc-alarm.jpg";
import imgPpe from "@/assets/svc-ppe.jpg";
import imgLed from "@/assets/svc-led.jpg";
import imgTrain from "@/assets/svc-training.jpg";

const services = [
  { icon: Flame, img: imgExt, title: "Fire Extinguishers", desc: "All types — ABC, CO₂, foam, water, K-class. ISI & CE approved supply and installation." },
  { icon: Wrench, img: imgRefill, title: "Refilling & AMC", desc: "Specialist in refilling, annual maintenance contracts and hydro testing of cylinders." },
  { icon: ShieldAlert, img: imgFm, title: "FM 200 & CO₂ Flooding", desc: "Clean agent fire suppression systems for server rooms, panels and process plants." },
  { icon: Droplets, img: imgHyd, title: "Hydrant & Sprinkler", desc: "Design, supply and installation of fire hydrant lines, hose reels and sprinkler systems." },
  { icon: Siren, img: imgAlarm, title: "Alarm & Detection", desc: "Smoke detectors, heat sensors, manual call points and addressable alarm panels." },
  { icon: HardHat, img: imgPpe, title: "PPE & Safety Signs", desc: "Fire suits, blankets, ladder stretchers, wind socks, vinyl boards and safety stickers." },
  { icon: Lightbulb, img: imgLed, title: "LED Emergency Lighting", desc: "Reflectors, exit signage and emergency lighting solutions for compliant evacuation." },
  { icon: GraduationCap, img: imgTrain, title: "Training & Audits", desc: "On-site fire safety training, mock drills and detailed fire audits for any occupancy." },
];

export const Services = () => (
  <section id="services" className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
         style={{ backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

    <div className="container relative">
      <div className="max-w-3xl mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">What We Do</div>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1]">
          Complete Fire <span className="text-primary">Safety</span> Solutions
        </h2>
        <p className="mt-5 text-secondary-foreground/70 text-lg">
          Dealers, services and supply of every fire safety product your facility needs — under one roof.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="group relative overflow-hidden rounded-sm bg-secondary border border-secondary-foreground/10 hover:border-primary transition-smooth"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                width={768}
                height={576}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
              <div className="absolute top-3 left-3 w-11 h-11 rounded-sm bg-primary text-primary-foreground flex items-center justify-center shadow-fire">
                <s.icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <span className="absolute top-3 right-3 font-display text-xs text-white/70">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide group-hover:text-primary transition-smooth">
                {s.title}
              </h3>
              <p className="text-sm text-secondary-foreground/65 mt-2 leading-relaxed">
                {s.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
