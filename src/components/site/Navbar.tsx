import { useEffect, useState } from "react";
import { Menu, Phone, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "./EnquiryDialog";
import logo from "@/assets/logo-sfireline.png";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#products", label: "Products" },
  { href: "#vendors", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { open: openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "bg-secondary/95 backdrop-blur-md shadow-elevated" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-3 text-secondary-foreground">
          <img
            src={logo}
            alt="S Fire Line — Fire Protection. Safety. Trust."
            className="h-14 w-14 md:h-16 md:w-16 object-contain drop-shadow-[0_4px_12px_hsl(var(--primary)/0.4)]"
          />
          <div className="leading-tight hidden sm:block">
            <div className="font-display text-xl font-bold tracking-wide">S FIRE LINE</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Fire Protection · Safety · Trust</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-secondary-foreground/80 hover:text-primary transition-smooth"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:8181026666" className="flex items-center gap-2 text-secondary-foreground">
            <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center animate-pulse-glow">
              <Phone className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-primary">24/7 Call</div>
              <div className="text-sm font-bold">+91 81810 26666</div>
            </div>
          </a>
          <Button onClick={openEnquiry} variant="fire" size="sm" className="ml-2">
            <Sparkles className="w-4 h-4 mr-1.5" /> Get Quote
          </Button>
        </div>

        <button
          className="lg:hidden text-secondary-foreground p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-secondary border-t border-secondary-foreground/10">
          <nav className="container py-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-secondary-foreground hover:text-primary uppercase text-sm font-medium tracking-wider"
              >
                {l.label}
              </a>
            ))}
            <Button onClick={() => { setOpen(false); openEnquiry(); }} variant="fire" className="mt-3">
              <Sparkles className="w-4 h-4 mr-1.5" /> Request a Quote
            </Button>
            <Button asChild variant="outlineLight" className="mt-2">
              <a href="tel:8181026666">Call +91 81810 26666</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
