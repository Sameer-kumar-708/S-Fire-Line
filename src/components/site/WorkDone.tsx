import { CheckCircle2, MapPin, Building2, Factory, Loader2 } from "lucide-react";
import warehouse from "@/assets/work-warehouse.jpg";
import appliances from "@/assets/work-appliances.jpg";
import engineering from "@/assets/work-engineering.jpg";
import filtro from "@/assets/work-filtro.jpg";
import retail from "@/assets/work-retail.jpg";

type Project = { name: string; location?: string };

const residential: Project[] = [
  { name: "Godrej City Panvel", location: "Phase 2 & 5" },
  { name: "Indiabulls Green Park", location: "Panvel" },
  { name: "CIDCO Home Project", location: "Nhavde" },
  { name: "Fairmount Housing", location: "Wakad" },
  { name: "Global Enrise", location: "Kalewadi" },
  { name: "Pride Universal", location: "Thergoan" },
  { name: "ANP Atlantic", location: "Baner" },
];

const industrial: Project[] = [
  { name: "Haier Appliances India Pvt Ltd", location: "Ranjangoan Plant" },
  { name: "Belden India Pvt Ltd", location: "Chakan Plant" },
  { name: "FiltroMechanica India Pvt Ltd", location: "Sanaswadi" },
  { name: "Duroshox Pvt Ltd", location: "Sanaswadi Plant 1 & 2, Ranjangoan" },
  { name: "Bhakti Warehouse", location: "Shikrapur" },
  { name: "M-Tek India Pvt Ltd", location: "Ranjangoan & Sanaswadi" },
  { name: "Capson India Pvt Ltd" },
  { name: "Commander Watertech Pvt Ltd" },
  { name: "K-Plast India Pvt Ltd" },
  { name: "Medisqure Hospital", location: "Koregaon Bhima" },
  { name: "Shantai Multispeciality Hospital" },
];

const running: Project[] = [
  { name: "Raj Kapoor Bungalow" },
  { name: "Arihant Aleenta" },
  { name: "Star Cooling Systems Pvt Ltd", location: "Shikrapur" },
];

const heroProjects = [
  { client: "Haier Appliances India", scope: "Hydrant System · Sprinklers · AMC", location: "Ranjangoan Plant", img: appliances },
  { client: "Godrej City Panvel", scope: "Phase 2 & 5 · Fire Protection", location: "Panvel", img: engineering },
  { client: "Duroshox Pvt Ltd", scope: "Plant 1 & 2 · Ranjangoan", location: "Sanaswadi", img: filtro },
  { client: "Bhakti Warehouse", scope: "Extinguishers · Hose Reels · Signage", location: "Shikrapur", img: warehouse },
  { client: "Indiabulls Green Park", scope: "Residential Tower Fire System", location: "Panvel", img: retail },
];

const ProjectList = ({
  title,
  icon: Icon,
  items,
  accent,
  badge,
}: {
  title: string;
  icon: typeof Building2;
  items: Project[];
  accent: string;
  badge: string;
}) => (
  <div className="bg-card border-2 border-border hover:border-primary/40 rounded-sm p-6 md:p-8 shadow-card hover:shadow-elevated transition-smooth">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-dashed border-border">
      <div className={`w-12 h-12 rounded-sm bg-gradient-to-br ${accent} flex items-center justify-center shadow-fire`}>
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">{badge}</div>
        <h3 className="font-display text-2xl md:text-3xl font-bold uppercase text-foreground leading-none mt-0.5">
          {title}
        </h3>
      </div>
    </div>
    <ul className="space-y-3">
      {items.map((p) => (
        <li
          key={p.name}
          className="flex items-start gap-3 group/item p-2 -mx-2 rounded-sm hover:bg-primary/5 transition-smooth"
        >
          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5 group-hover/item:scale-110 transition-smooth" />
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-foreground leading-tight">{p.name}</div>
            {p.location && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <MapPin className="w-3 h-3" />
                {p.location}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export const WorkDone = () => (
  <section
    id="work"
    className="py-24 bg-gradient-to-b from-background via-muted to-background relative overflow-hidden"
  >
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />

    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-4">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Our Portfolio</span>
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1] text-foreground">
          Projects We've <br />
          <span className="bg-gradient-fire bg-clip-text text-transparent">Delivered</span>
        </h2>
        <p className="mt-5 text-muted-foreground text-lg">
          Trusted across residential townships, manufacturing plants, hospitals and warehouses — turnkey fire safety
          systems delivered on time.
        </p>
      </div>

      {/* Featured imagery strip */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {heroProjects.slice(0, 3).map((p) => (
          <article
            key={p.client}
            className="group relative rounded-sm overflow-hidden shadow-card hover:shadow-elevated transition-smooth"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <img
                src={p.img}
                alt={`${p.client} fire safety installation`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-[10px] font-display uppercase tracking-widest rounded-sm shadow-fire">
                ✓ Completed
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-secondary-foreground">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-primary mb-1.5">
                  <MapPin className="w-3 h-3" /> {p.location}
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold uppercase leading-tight">{p.client}</h3>
                <p className="text-sm text-secondary-foreground/80 mt-1.5">{p.scope}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Categorized project lists */}
      <div className="grid lg:grid-cols-3 gap-6">
        <ProjectList
          title="Residential & Commercial"
          badge="Done"
          icon={Building2}
          items={residential}
          accent="from-primary to-primary-glow"
        />
        <ProjectList
          title="Industrial & Healthcare"
          badge="Done"
          icon={Factory}
          items={industrial}
          accent="from-accent to-primary"
        />
        <div className="space-y-6">
          <ProjectList
            title="Running Projects"
            badge="In Progress"
            icon={Loader2}
            items={running}
            accent="from-primary-glow to-accent"
          />
          <div className="bg-gradient-fire text-primary-foreground p-6 rounded-sm shadow-fire">
            <div className="font-display text-3xl font-bold uppercase leading-tight">
              Your project next?
            </div>
            <p className="mt-2 text-sm opacity-90">
              From single-site installs to multi-plant rollouts — get a free site survey & quote.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { n: "50+", l: "Projects Delivered" },
          { n: "30+", l: "AMC Contracts" },
          { n: "5+", l: "Years Experience" },
          { n: "24/7", l: "Emergency Service" },
        ].map((s) => (
          <div key={s.l} className="bg-secondary text-secondary-foreground p-6 text-center rounded-sm shadow-card border-b-4 border-primary">
            <div className="font-display text-4xl md:text-5xl font-bold text-primary">{s.n}</div>
            <div className="text-xs uppercase tracking-[0.2em] mt-1 opacity-80">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
