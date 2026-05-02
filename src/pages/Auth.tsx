import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Admin Login — S Fire Line";
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin", { replace: true });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate("/admin", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    if (!email || password.length < 6) {
      toast({ title: "Invalid credentials", description: "Password must be 6+ characters", variant: "destructive" });
      return;
    }
    setLoading(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setLoading(false);
      if (error) return toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
      toast({ title: "Account created", description: "Check your email to confirm, then sign in." });
      setMode("signin");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) return toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
    }
  };

  return (
    <main className="min-h-screen bg-secondary text-secondary-foreground flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <a href="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-11 h-11 rounded-sm bg-gradient-fire flex items-center justify-center shadow-fire">
            <Flame className="w-6 h-6 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-2xl font-bold tracking-wide">S FIRE LINE</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Admin Portal</div>
          </div>
        </a>

        <form onSubmit={handleSubmit} className="bg-background text-foreground rounded-sm shadow-elevated p-7 border-t-4 border-primary">
          <h1 className="font-display text-3xl font-bold uppercase">
            {mode === "signin" ? "Admin Sign In" : "Create Account"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1 mb-6">
            {mode === "signin" ? "Access the enquiries dashboard." : "First user must be granted admin role."}
          </p>

          <div className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required className="mt-1.5 h-11" autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required minLength={6} className="mt-1.5 h-11" autoComplete={mode === "signin" ? "current-password" : "new-password"} />
            </div>
            <Button type="submit" variant="fire" size="lg" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><LogIn className="mr-2 w-4 h-4" /> {mode === "signin" ? "Sign In" : "Sign Up"}</>}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-5 text-sm text-muted-foreground hover:text-primary w-full text-center"
          >
            {mode === "signin" ? "Need an account? Sign up" : "Already registered? Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Auth;
