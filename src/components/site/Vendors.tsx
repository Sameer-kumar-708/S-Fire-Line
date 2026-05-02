import godrej from "@/assets/vendor-godrej.png";
import lt from "@/assets/vendor-lt.png";
import arihant from "@/assets/vendor-arihant.png";
import krushna from "@/assets/vendor-krushna.png";
import indiabulls from "@/assets/vendor-indiabulls.png";
import jk from "@/assets/vendor-jk.png";
import worbay from "@/assets/vendor-worbay.png";
import duroshox from "@/assets/vendor-duroshox.png";

const vendors = [
  { name: "Godrej Properties", logo: godrej, sector: "Real Estate" },
  { name: "L&T", logo: lt, sector: "Engineering · Construction" },
  { name: "Arihant Builder", logo: arihant, sector: "Real Estate" },
  { name: "Krushna Group", logo: krushna, sector: "Infrastructure" },
  { name: "India Bulls", logo: indiabulls, sector: "Finance · Real Estate" },
  { name: "JK Infra Utilities Pvt Ltd", logo: jk, sector: "Infrastructure" },
  { name: "Worbay", logo: worbay, sector: "Technology" },
  { name: "Duroshox Pvt Ltd", logo: duroshox, sector: "Manufacturing" },
];

export const Vendors = () => (
  <section id="vendors" className="py-24 bg-gradient-to-br from-secondary via-secondary to-primary/20 relative overflow-hidden">
    <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
    <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />

    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto mb-14 text-secondary-foreground">
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">Trusted Clients & Vendors</div>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1]">
          Powering Safety for <br />
          <span className="bg-gradient-fire bg-clip-text text-transparent">Industry Leaders</span>
        </h2>
        <p className="mt-5 text-secondary-foreground/75 text-lg">
          From real estate giants to infrastructure majors and precision manufacturers — these organizations
          rely on S Fire Line for their fire protection needs.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {vendors.map((v, i) => (
          <div
            key={v.name}
            className="group bg-background aspect-[5/3] flex flex-col items-center justify-center p-6 text-center hover:bg-gradient-fire transition-smooth relative overflow-hidden rounded-sm shadow-card hover:shadow-fire hover:-translate-y-1"
          >
            <div className="flex-1 w-full flex items-center justify-center mb-2">
              <img
                src={v.logo}
                alt={`${v.name} logo`}
                loading="lazy"
                width={512}
                height={512}
                className="max-h-20 md:max-h-24 w-auto object-contain group-hover:scale-110 group-hover:brightness-0 group-hover:invert transition-smooth duration-500"
              />
            </div>
            <div className="font-display text-sm font-bold uppercase tracking-wide leading-tight text-foreground group-hover:text-primary-foreground transition-smooth">
              {v.name}
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary-foreground/80 mt-1">
              {v.sector}
            </div>
            <span className="absolute top-2 right-3 font-display text-[10px] text-muted-foreground/40 group-hover:text-primary-foreground/70">
              #{String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-secondary-foreground/70 mt-10 italic">
        … and many more growing partners across Pune, Maharashtra and India.
      </p>
    </div>
  </section>
);
