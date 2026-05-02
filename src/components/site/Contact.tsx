import { useState } from "react";
import { Mail, MapPin, Phone, Send, User } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20).regex(/^[0-9+\-\s()]+$/),
  email: z.string().trim().max(255).email().optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000),
});

export const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const raw = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast({ title: "Check the form", description: parsed.error.errors[0]?.message ?? "Invalid input", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("enquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email ? parsed.data.email : null,
      message: parsed.data.message,
      source: "contact_form",
    });
    setLoading(false);
    if (error) {
      toast({ title: "Could not send", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Enquiry received ✓", description: "We'll get back within 24 hours." });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 bg-secondary text-secondary-foreground">
      <div className="container grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">Get in Touch</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-[1]">
            Let's Secure <br /> Your <span className="text-primary">Premises.</span>
          </h2>
          <p className="mt-5 text-secondary-foreground/70 text-lg max-w-md">
            Need a fire audit, AMC quote, or product enquiry? Reach out — Ajim Patel and the S Fire Line team are
            ready to help.
          </p>

          <div className="mt-10 space-y-5">
            <a href="tel:8181026666" className="flex items-start gap-4 group">
              <span className="w-12 h-12 rounded-sm bg-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-smooth">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-widest text-secondary-foreground/50">Call us anytime</div>
                <div className="font-display text-2xl font-bold">+91 81810 26666</div>
              </div>
            </a>
            <a href="mailto:Sfireline7@gmail.com" className="flex items-start gap-4 group">
              <span className="w-12 h-12 rounded-sm bg-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-smooth">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-widest text-secondary-foreground/50">Email</div>
                <div className="font-display text-xl font-bold">Sfireline7@gmail.com</div>
              </div>
            </a>
            <div>
              <div className="text-xs uppercase tracking-widest text-secondary-foreground/50 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Our 3 Offices
              </div>
              <div className="space-y-3">
                {[
                  { c: "Shikrapur (HO)", a: "Shop No. 01, Mulani Niwas, Shikrapur Chakan Road, Jategaon Kh., Shikrapur 412208" },
                  { c: "Kharghar", a: "Shop No. 10, L-20, Swapnpurti, Sector 36, Kharghar 410210" },
                  { c: "Mumbai", a: "Shop No. B-11, Shreya Co-op Hsg Society Ltd, New Tilak Nagar, Chembur, Mumbai 400089" },
                ].map((o) => (
                  <div key={o.c} className="border-l-2 border-primary pl-4">
                    <div className="font-display font-bold uppercase text-sm text-primary">{o.c}</div>
                    <div className="text-sm text-secondary-foreground/80 leading-snug">{o.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-background text-foreground p-8 md:p-10 rounded-sm shadow-elevated"
        >
          <h3 className="font-display text-2xl font-bold uppercase mb-6">Request a Quote</h3>
          <div className="space-y-4">
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input name="name" required placeholder="Full Name" className="pl-10 h-12" />
            </div>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input name="phone" required type="tel" placeholder="Phone Number" className="pl-10 h-12" />
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input name="email" type="email" placeholder="Email (optional)" className="pl-10 h-12" />
            </div>
            <Textarea name="message" required placeholder="Tell us about your requirement..." rows={5} />
            <Button type="submit" variant="fire" size="lg" className="w-full" disabled={loading}>
              {loading ? "Sending..." : <>Send Enquiry <Send className="ml-2 w-4 h-4" /></>}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
