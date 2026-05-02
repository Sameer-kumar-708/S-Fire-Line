import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Loader2, Send, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20).regex(/^[0-9+\-\s()]+$/, "Digits only"),
  email: z.string().trim().max(255).email("Invalid email").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Tell us a bit more").max(2000),
});

interface Ctx {
  open: () => void;
  close: () => void;
}
const EnquiryCtx = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

const SEEN_KEY = "sfl_enquiry_seen";

export const EnquiryProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Auto-popup on first visit after a short delay
  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const t = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(SEEN_KEY, "1");
    }, 3500);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast({ title: "Check the form", description: parsed.error.errors[0]?.message, variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("enquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      message: parsed.data.message,
      source: "popup",
    });
    setLoading(false);
    if (error) {
      toast({ title: "Could not send", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Enquiry received ✓", description: "Our team will call you within 24 hours." });
    (e.target as HTMLFormElement).reset();
    setIsOpen(false);
  };

  return (
    <EnquiryCtx.Provider value={{ open, close }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden border-t-4 border-primary">
          <div className="bg-gradient-fire p-5 text-primary-foreground">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-bold opacity-90">
              <ShieldCheck className="w-4 h-4" /> Free Site Audit
            </div>
            <DialogHeader className="mt-2 text-left">
              <DialogTitle className="font-display text-2xl md:text-3xl font-bold uppercase text-primary-foreground">
                Request a Quote
              </DialogTitle>
              <DialogDescription className="text-primary-foreground/85">
                Quick reply within 24 hours · No obligation.
              </DialogDescription>
            </DialogHeader>
          </div>
          <form onSubmit={handleSubmit} className="p-5 space-y-3 bg-background">
            <Input name="name" required placeholder="Full Name *" maxLength={100} className="h-11" />
            <Input name="phone" required type="tel" placeholder="Phone Number *" maxLength={20} className="h-11" />
            <Input name="email" type="email" placeholder="Email (optional)" maxLength={255} className="h-11" />
            <Textarea name="message" required placeholder="Your requirement *" rows={3} maxLength={2000} />
            <Button type="submit" variant="fire" size="lg" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Sending...</> : <>Send Enquiry <Send className="ml-2 w-4 h-4" /></>}
            </Button>
            <p className="text-[11px] text-muted-foreground text-center">
              🔒 Sent securely to our admin team only.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </EnquiryCtx.Provider>
  );
};
