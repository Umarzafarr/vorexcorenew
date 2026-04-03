import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Navbar() {
  const { toggleCart, itemCount } = useCartStore();
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdmin(session.user.id);
      else setIsAdmin(false);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdmin(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, []);

  const checkAdmin = async (userId: string) => {
    const { data } = await supabase.rpc('has_role', { _user_id: userId, _role: 'admin' });
    setIsAdmin(!!data);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: "Logged out" });
    navigate("/");
  };

  const count = itemCount();

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-sm border-b border-border" : "bg-transparent border-b border-transparent"}`}>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center glow-blue">
            <span className="font-display text-sm font-bold text-primary-foreground">V</span>
          </div>
          <span className="font-display text-lg font-bold tracking-wider text-foreground">
            VOREX<span className="text-primary">CORE</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {[
            { to: "/", label: "Home" },
            { to: "/products", label: "Products" },
            ...(user ? [{ to: "/orders", label: "My Orders" }] : []),
          ].map((link) => (
            <Link key={link.to} to={link.to} className="story-link text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={toggleCart} className="relative hover:text-primary hover-scale">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Button>

          {isAdmin && (
            <Button variant="ghost" size="icon" asChild className="hover:text-accent hover-scale">
              <Link to="/admin"><Shield className="h-5 w-5" /></Link>
            </Button>
          )}

          {user ? (
            <Button variant="ghost" size="icon" onClick={handleLogout} className="hover:text-destructive hover-scale">
              <LogOut className="h-5 w-5" />
            </Button>
          ) : (
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 btn-glow ml-1" asChild>
              <Link to="/auth"><User className="h-4 w-4 mr-1" /> Sign In</Link>
            </Button>
          )}

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-border px-4 py-4 space-y-3 animate-fade-in">
          <Link to="/" className="block text-sm font-medium text-muted-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" className="block text-sm font-medium text-muted-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Products</Link>
          {user && <Link to="/orders" className="block text-sm font-medium text-muted-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>My Orders</Link>}
        </div>
      )}
    </nav>
  );
}
