import installation from "@/assets/gallery-installation.jpg";
import training from "@/assets/gallery-training.jpg";
import amc from "@/assets/gallery-amc.jpg";
import pump from "@/assets/gallery-pump.jpg";

const items = [
  { img: installation, title: "Sprinkler & Hydrant Systems", tag: "Industrial Installation" },
  { img: pump, title: "Fire Pump Rooms", tag: "Design & Commissioning" },
  { img: amc, title: "AMC & Refilling", tag: "Annual Maintenance" },
  { img: training, title: "On-site Fire Training", tag: "Mock Drills · PPE" },
];

export const Gallery = () => (
  <section id="gallery" className="py-24 bg-secondary text-secondary-foreground">
    <div className="container">
      <div className="max-w-2xl mb-14">
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">Our Work</div>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1]">
          Installations <span className="text-primary">in Action</span>
        </h2>
        <p className="text-secondary-foreground/70 mt-4 text-lg">
          From design to commissioning — real projects delivered for builders, factories and infrastructure leaders.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((it, i) => (
          <article
            key={it.title}
            className={`group relative rounded-sm overflow-hidden border border-secondary-foreground/10 hover:border-primary transition-smooth ${
              i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
            }`}
          >
            <div className={`overflow-hidden ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`}>
              <img
                src={it.img}
                alt={it.title}
                loading="lazy"
                width={1280}
                height={960}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="text-[10px] uppercase tracking-[0.25em] text-primary font-bold">{it.tag}</div>
              <h3 className="font-display text-xl md:text-2xl font-bold uppercase text-white mt-1">{it.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
