import { Award, BadgeCheck, Clock, Users } from "lucide-react";

const features = [
  { icon: BadgeCheck, title: "ISI & CE Approved", desc: "All equipment certified to national standards." },
  { icon: Award, title: "Licensed Specialists", desc: "Refilling, AMC, hydro testing, installation & training." },
  { icon: Users, title: "Trusted by Leaders", desc: "Serving builders, infra & manufacturing giants." },
  { icon: Clock, title: "24/7 Emergency", desc: "Rapid response across Pune & Maharashtra." },
];

export const About = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container grid lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5">
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">About S Fire Line</div>
        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1] text-foreground">
          Securing Lives <br />
          <span className="text-stroke">through</span> <br />
          Engineering Excellence.
        </h2>
        <div className="w-20 h-1 bg-primary mt-6" />
      </div>

      <div className="lg:col-span-7 space-y-6">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Headquartered on Shikrapur–Chakan Road, Pune, <strong className="text-foreground">S Fire Line</strong> is a complete
          fire production, contracting and consulting firm. Led by <strong className="text-foreground">Ajim Patel</strong>,
          we deliver end-to-end fire safety — from supplying ISI &amp; CE approved extinguishers to designing FM 200
          flooding systems for industrial plants.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Our specialty: refilling, AMC, hydro testing, installation, and on-site fire safety training. We also
          supply sirens, fire blankets, fire suits, traffic safety equipment, PPE, safety signage and LED emergency
          lighting solutions.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 pt-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-5 border border-border rounded-sm hover:border-primary hover:shadow-card transition-smooth bg-card"
            >
              <f.icon className="w-7 h-7 text-primary mb-3 group-hover:scale-110 transition-smooth" />
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
