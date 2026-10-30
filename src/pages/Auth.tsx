import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { session, loading: sessionLoading } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!sessionLoading && session) navigate("/dashboard", { replace: true });
  }, [session, sessionLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      navigate("/dashboard", { replace: true });
    } catch (err) {
      toast({
        title: "Sign in failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <Helmet>
        <title>Sign In — MindfulU Admin</title>
        <meta name="description" content="Owner sign-in for Search Console analytics and peer-story moderation in MindfulU." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <Card className="w-full max-w-sm p-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to dashboard
        </Link>

        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck className="w-5 h-5 text-sage" />
          <h1 className="text-xl font-serif font-bold text-foreground">Owner sign in</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Approved owners sign in for Search Console analytics and peer-story moderation. Student wellness tools do not require sign-in.
        </p>
        <p className="text-sm text-muted-foreground mb-6">Wellness records are stored in this browser's local storage or this installed app's storage. Anyone using the same browser profile or device may be able to read them. MindfulU does not encrypt or password-protect this storage; owner sign-in does not lock student wellness records. <Link to="/privacy" className="text-primary underline">Privacy details</Link></p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Sign in
          </Button>
        </form>

        <p className="mt-4 text-xs text-muted-foreground text-center">
          Accounts are not open for registration. Only approved owner accounts can sign in.
        </p>
      </Card>
    </div>
  );
};

export default Auth;
