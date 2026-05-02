import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, LogOut, Mail, MessageSquare, Phone, RefreshCw, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  source: string;
  status: string;
  created_at: string;
}

const Admin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [authChecking, setAuthChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    document.title = "Admin Dashboard — S Fire Line";
  }, []);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth", { replace: true });
        return;
      }
      setUserEmail(session.user.email ?? "");
      setUserId(session.user.id);
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id);
      const admin = !!roles?.some((r) => r.role === "admin");
      setIsAdmin(admin);
      setAuthChecking(false);
      if (admin) await loadEnquiries();
      else setLoading(false);
    };
    init();

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate("/auth", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const loadEnquiries = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) {
      toast({ title: "Failed to load", description: error.message, variant: "destructive" });
      return;
    }
    setEnquiries(data ?? []);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (error) return toast({ title: "Update failed", description: error.message, variant: "destructive" });
    setEnquiries((p) => p.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setEnquiries((p) => p.filter((e) => e.id !== id));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  if (authChecking) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <RefreshCw className="w-6 h-6 animate-spin text-primary" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted">
      <header className="bg-secondary text-secondary-foreground">
        <div className="container flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-sm bg-gradient-fire flex items-center justify-center shadow-fire">
              <Flame className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl font-bold tracking-wide">S FIRE LINE</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Admin Dashboard</div>
            </div>
          </a>
          <div className="flex items-center gap-3">
            <span className="text-sm text-secondary-foreground/70 hidden sm:inline">{userEmail}</span>
            <Button variant="outlineLight" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <section className="container py-10">
        {!isAdmin ? (
          <div className="bg-background rounded-sm shadow-card p-8 max-w-2xl">
            <h1 className="font-display text-3xl font-bold uppercase">Access pending</h1>
            <p className="text-muted-foreground mt-3">
              Your account <strong>{userEmail}</strong> is signed in but has not been granted the <code className="bg-muted px-1.5 py-0.5 rounded">admin</code> role yet.
            </p>
            <p className="text-muted-foreground mt-3">
              To grant admin access, an existing admin must add a row to the <code className="bg-muted px-1.5 py-0.5 rounded">user_roles</code> table for your user id:
            </p>
            <pre className="mt-3 bg-muted rounded p-3 text-xs overflow-x-auto">{`user_id: ${userId}\nrole:    admin`}</pre>
            <p className="text-xs text-muted-foreground mt-4">
              For the very first admin, add this row from the Backend dashboard.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="font-display text-4xl font-bold uppercase">Enquiries</h1>
                <p className="text-muted-foreground mt-1">{enquiries.length} total · newest first</p>
              </div>
              <Button variant="dark" size="sm" onClick={loadEnquiries} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
              </Button>
            </div>

            {loading ? (
              <div className="text-center py-20 text-muted-foreground">Loading...</div>
            ) : enquiries.length === 0 ? (
              <div className="bg-background rounded-sm shadow-card p-12 text-center">
                <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No enquiries yet. They'll appear here as customers submit the form.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {enquiries.map((e) => (
                  <article key={e.id} className="bg-background rounded-sm shadow-card border-l-4 border-primary p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display text-xl font-bold uppercase flex items-center gap-2">
                            <User className="w-4 h-4 text-primary" /> {e.name}
                          </h3>
                          <Badge variant={e.status === "new" ? "default" : "secondary"} className="uppercase text-[10px]">
                            {e.status}
                          </Badge>
                          <Badge variant="outline" className="uppercase text-[10px]">{e.source}</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {new Date(e.created_at).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <select
                          value={e.status}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
                          className="text-xs border border-border rounded-sm px-2 py-1 bg-background"
                        >
                          <option value="new">new</option>
                          <option value="contacted">contacted</option>
                          <option value="closed">closed</option>
                        </select>
                        <Button size="sm" variant="ghost" onClick={() => remove(e.id)}>
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 text-sm mb-3">
                      <a href={`tel:${e.phone}`} className="flex items-center gap-2 hover:text-primary">
                        <Phone className="w-4 h-4 text-primary" /> {e.phone}
                      </a>
                      {e.email && (
                        <a href={`mailto:${e.email}`} className="flex items-center gap-2 hover:text-primary truncate">
                          <Mail className="w-4 h-4 text-primary" /> {e.email}
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-foreground bg-muted rounded-sm p-3 whitespace-pre-wrap">{e.message}</p>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
};

export default Admin;
