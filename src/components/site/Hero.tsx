import { ArrowRight, Phone, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "./EnquiryDialog";
import heroImg from "@/assets/hero-firefighters.jpg";

export const Hero = () => {
  const { open } = useEnquiry();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-secondary overflow-hidden pt-24"
    >
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="S Fire Line firefighters with rescue truck and red emergency lights"
          className="w-full h-full object-cover opacity-70"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
        {/* color accents */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute bottom-32 left-10 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container relative z-10 py-12 lg:py-20">
        <div className="max-w-4xl text-secondary-foreground animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/40 backdrop-blur mb-6">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
              ISI &amp; CE Certified · Pune, Maharashtra
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.9]">
            Fire Safety <br />
            <span className="bg-gradient-fire bg-clip-text text-transparent">Engineered</span> <br />
            to Save Lives.
          </h1>

          <p className="mt-6 text-base md:text-xl text-secondary-foreground/85 max-w-2xl">
            Pune's trusted Fire Production Engineers, Contractors &amp; Consultants.
            Extinguishers, hydrant systems, alarm panels, AMC, refilling, installation &amp; training.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={open} variant="fire" size="lg" className="text-base shadow-fire">
              <Sparkles className="mr-2 w-4 h-4" /> Request a Free Quote
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <a href="tel:8181026666"><Phone className="mr-2 w-4 h-4" /> +91 81810 26666</a>
            </Button>
            <Button asChild variant="dark" size="lg" className="bg-secondary-foreground/10 border border-secondary-foreground/20 hover:bg-secondary-foreground/20">
              <a href="#services">Explore Services <ArrowRight className="ml-2 w-4 h-4" /></a>
            </Button>
          </div>

          {/* Trust strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
            {[
              { icon: Zap, label: "24/7 Emergency" },
              { icon: ShieldCheck, label: "ISI Certified" },
              { icon: Sparkles, label: "13+ Years" },
              { icon: Phone, label: "Free Site Audit" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2 px-3 py-2 rounded-sm bg-secondary-foreground/5 border border-secondary-foreground/10 backdrop-blur-sm">
                <b.icon className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Quote button — sticky on screen */}
      <button
        onClick={open}
        className="fixed bottom-6 right-6 z-40 group bg-gradient-fire text-primary-foreground px-5 py-3.5 rounded-full shadow-fire animate-pulse-glow font-display uppercase text-sm font-bold tracking-wider flex items-center gap-2 hover:scale-105 transition-smooth"
        aria-label="Request a quote"
      >
        <Sparkles className="w-4 h-4" /> Get Quote
      </button>

      <div className="absolute bottom-0 left-0 right-0 bg-primary text-primary-foreground py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap font-display uppercase tracking-widest text-sm">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0">
              {[
                "Fire Extinguishers",
                "Hydrant Systems",
                "FM 200 & CO₂ Flooding",
                "Alarm Panels",
                "Refilling & AMC",
                "Hydro Testing",
                "PPE & Safety Signs",
                "Fire Training",
              ].map((t) => (
                <span key={t} className="mx-8 flex items-center gap-8">
                  {t} <span className="opacity-50">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
