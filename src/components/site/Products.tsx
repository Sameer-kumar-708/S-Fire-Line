import { Button } from "@/components/ui/button";
import ext from "@/assets/product-extinguisher.png";
import hose from "@/assets/product-hose.png";
import alarm from "@/assets/product-alarm.png";
import hydrant from "@/assets/product-hydrant.png";
import { ArrowUpRight } from "lucide-react";

const products = [
  { img: ext, title: "Fire Extinguishers", tag: "ABC · CO₂ · Foam · K-Class" },
  { img: hose, title: "Hose Reels", tag: "Swinging & Fixed Type" },
  { img: alarm, title: "Alarm Panels", tag: "Conventional & Addressable" },
  { img: hydrant, title: "Hydrant Cabinets", tag: "Single & Double Door" },
];

export const Products = () => (
  <section id="products" className="py-24 bg-background">
    <div className="container">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">Our Products</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1] text-foreground max-w-2xl">
            Equipment Built to <span className="text-primary">Save Lives</span>
          </h2>
        </div>
        <Button asChild variant="dark" size="lg">
          <a href="#contact">Request Catalogue <ArrowUpRight className="ml-2 w-4 h-4" /></a>
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <article
            key={p.title}
            className="group relative bg-muted rounded-sm overflow-hidden border border-border hover:border-primary hover:shadow-fire transition-smooth"
          >
            <div className="aspect-square bg-gradient-to-b from-muted to-background flex items-center justify-center p-8 overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                width={768}
                height={768}
                className="w-full h-full object-contain group-hover:scale-110 transition-smooth duration-500"
              />
            </div>
            <div className="p-5 border-t border-border bg-card">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">{p.title}</h3>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{p.tag}</p>
            </div>
            <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </article>
        ))}
      </div>
    </div>
  </section>
);
