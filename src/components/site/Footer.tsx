import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo-sfireline.png";

const offices = [
  {
    city: "Shikrapur (HO)",
    address: "Shop No. 01, Mulani Niwas, Shikrapur Chakan Road, Jategaon Kh., Shikrapur 412208",
  },
  {
    city: "Kharghar",
    address: "Shop No. 10, L-20, Swapnpurti, Sector 36, Kharghar 410210",
  },
  {
    city: "Mumbai",
    address: "Shop No. B-11, Shreya Co-op Hsg Society Ltd, New Tilak Nagar, Chembur, Mumbai 400089",
  },
];

export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground border-t-4 border-primary">
    <div className="container py-14 grid lg:grid-cols-4 gap-10">
      {/* Brand */}
      <div className="lg:col-span-1">
        <div className="flex items-center gap-3">
          <img src={logo} alt="S Fire Line logo" className="h-16 w-16 object-contain" />
          <div>
            <div className="font-display text-2xl font-bold uppercase tracking-wide">S Fire Line</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-primary mt-0.5">
              Fire Protection · Safety · Trust
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-secondary-foreground/70 leading-relaxed">
          ISI & CE certified Fire Production Engineers, Contractors & Consultants. Trusted across Maharashtra for
          turnkey fire safety solutions.
        </p>
        <div className="mt-5 flex items-center gap-2">
          <span className="px-2 py-1 bg-primary text-primary-foreground text-[10px] font-display uppercase tracking-widest rounded-sm">
            ✓ Since 2020
          </span>
          <span className="text-xs text-secondary-foreground/60">786</span>
        </div>
      </div>

      {/* Offices */}
      <div className="lg:col-span-2">
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-5">Our Offices</div>
        <div className="grid sm:grid-cols-3 gap-5">
          {offices.map((o) => (
            <div
              key={o.city}
              className="bg-secondary-foreground/5 hover:bg-primary/10 border border-secondary-foreground/10 hover:border-primary/40 p-4 rounded-sm transition-smooth"
            >
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-primary" />
                <div className="font-display font-bold uppercase text-sm">{o.city}</div>
              </div>
              <p className="text-xs text-secondary-foreground/75 leading-relaxed">{o.address}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-5">Reach Us</div>
        <div className="space-y-4">
          <a href="tel:8181026666" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-secondary-foreground/50">24/7 Call</div>
              <div className="font-bold">+91 81810 26666</div>
            </div>
          </a>
          <a href="mailto:Sfireline7@gmail.com" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-secondary-foreground/50">Email</div>
              <div className="font-bold text-sm">Sfireline7@gmail.com</div>
            </div>
          </a>
        </div>
      </div>
    </div>

    <div className="border-t border-secondary-foreground/10">
      <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-secondary-foreground/60 uppercase tracking-widest">
        <div>© {new Date().getFullYear()} S Fire Line · Ajim Patel · All rights reserved</div>
        <div>Pune · Kharghar · Mumbai</div>
      </div>
    </div>
  </footer>
);
