import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Cpu, Zap, Shield, Truck, Star, Sparkles,
  Timer, CreditCard, PackageCheck, Headphones, Smartphone,
  ChevronLeft, ChevronRight, Quote, BadgeCheck, Lock, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/integrations/supabase/client";

// Flash deal countdown hook
function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
        minutes: Math.floor(diff / (1000 * 60)) % 60,
        seconds: Math.floor(diff / 1000) % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

const reviews = [
  { name: "Ahmed K.", city: "Lahore", text: "Amazing quality products! Delivery was super fast. Definitely ordering again.", rating: 5 },
  { name: "Sara M.", city: "Karachi", text: "Best electronics store I've found. Cash on delivery made it so convenient!", rating: 5 },
  { name: "Usman R.", city: "Islamabad", text: "Authentic products at great prices. The AirPods I bought were 100% original.", rating: 4 },
  { name: "Fatima A.", city: "Rawalpindi", text: "Customer support was very helpful. Got my order within 2 days!", rating: 5 },
];

export default function Index() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [reviewIdx, setReviewIdx] = useState(0);

  // Flash deal: ends at midnight tonight
  const tomorrow = new Date();
  tomorrow.setHours(23, 59, 59, 999);
  const countdown = useCountdown(tomorrow);

  useEffect(() => {
    supabase.from("products").select("*").order("created_at", { ascending: false }).limit(8)
      .then(({ data }) => setProducts(data || []));
    supabase.from("categories").select("*").order("name")
      .then(({ data }) => setCategories(data || []));
  }, []);

  // Auto-rotate reviews
  useEffect(() => {
    const id = setInterval(() => setReviewIdx((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(id);
  }, []);

  const nextReview = useCallback(() => setReviewIdx((i) => (i + 1) % reviews.length), []);
  const prevReview = useCallback(() => setReviewIdx((i) => (i - 1 + reviews.length) % reviews.length), []);

  const categoryIcons = [Cpu, Smartphone, Headphones, Zap, Star, Shield];

  const perks = [
    { icon: Truck, title: "Fast Delivery Across Pakistan", desc: "2-3 day delivery nationwide" },
    { icon: CreditCard, title: "Cash on Delivery", desc: "Pay when you receive your order" },
    { icon: BadgeCheck, title: "100% Original Products", desc: "Genuine & authentic guaranteed" },
    { icon: Lock, title: "Secure Payments", desc: "Your data is fully protected" },
  ];

  const whyUs = [
    { icon: Truck, title: "Delivery Across Pakistan", desc: "We deliver to every major city and beyond. From Karachi to Peshawar, we've got you covered." },
    { icon: CreditCard, title: "Cash on Delivery", desc: "Don't trust online payments? No problem. Pay cash when your order arrives at your doorstep." },
    { icon: PackageCheck, title: "Authentic Products Only", desc: "Every product is sourced from authorized distributors. 100% original, zero compromise." },
    { icon: RefreshCw, title: "Easy Returns", desc: "Changed your mind? Return within 7 days for a full refund. No questions asked." },
  ];

  return (
    <div className="min-h-screen">
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-dark-section">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-[100px] animate-float" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[120px] animate-float-delayed" />
        <div className="absolute top-1/3 right-1/4 w-60 h-60 rounded-full bg-primary/10 blur-[80px]" />

        <div className="container relative mx-auto px-4 py-20 md:py-32 lg:py-40">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-sm font-medium text-primary mb-8">
              <Sparkles className="h-4 w-4" />
              <span>Pakistan's Premium Tech Store</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Next-Gen{" "}
              <span className="text-gradient">Shopping</span>
              <br />
              Experience
            </h1>

            <p className="text-lg md:text-xl text-[hsl(0_0%_70%)] mb-10 max-w-lg leading-relaxed">
              Premium electronics at unbeatable prices. Genuine products, cash on delivery, and fast shipping across Pakistan.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground btn-glow px-8 text-base h-12" asChild>
                <Link to="/products">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[hsl(0_0%_30%)] text-[hsl(0_0%_85%)] hover:bg-[hsl(0_0%_100%/0.05)] h-12 px-8 text-base" asChild>
                <Link to="/products">Explore Deals</Link>
              </Button>
            </div>

            {/* Trust badges inline */}
            <div className="flex flex-wrap gap-6 mt-12 text-[hsl(0_0%_50%)] text-sm">
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary" /> 100% Original</span>
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Free Shipping 5000+ PKR</span>
              <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-primary" /> Cash on Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PERKS BAR ========== */}
      <section className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {perks.map((p) => (
              <div key={p.title} className="flex items-center gap-3 p-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <p.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">{p.title}</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FLASH DEALS ========== */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl bg-dark-section p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/15 blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-accent/10 blur-[60px]" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Timer className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Flash Deals</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold">Limited Time Offers</h2>
              <p className="text-[hsl(0_0%_55%)] mt-1">Grab them before they're gone!</p>
            </div>

            {/* Countdown */}
            <div className="flex gap-3">
              {[
                { label: "HRS", value: countdown.hours },
                { label: "MIN", value: countdown.minutes },
                { label: "SEC", value: countdown.seconds },
              ].map((t) => (
                <div key={t.label} className="glass-dark rounded-xl px-4 py-3 text-center min-w-[64px]">
                  <p className="font-display text-2xl font-bold text-primary">{String(t.value).padStart(2, "0")}</p>
                  <p className="text-[10px] text-[hsl(0_0%_50%)] font-semibold tracking-wider mt-1">{t.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Show first 4 products as flash deals */}
          {products.length > 0 && (
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.slice(0, 4).map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-foreground">Shop by Category</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Browse our wide range of electronics categories</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat, i) => {
              const Icon = categoryIcons[i % categoryIcons.length];
              return (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="card-hover group relative rounded-2xl border border-border bg-card p-8 text-center overflow-hidden glow-card"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <p className="font-display text-sm font-semibold text-foreground tracking-wide">{cat.name}</p>
                    {cat.description && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{cat.description}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="bg-secondary/50">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">Featured Products</h2>
              <p className="text-muted-foreground mt-2">Handpicked for tech enthusiasts</p>
            </div>
            <Button variant="outline" className="hidden sm:inline-flex" asChild>
              <Link to="/products">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          {products.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Cpu className="mx-auto h-12 w-12 mb-4 opacity-30" />
              <p className="text-lg">No products yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          )}
          <div className="sm:hidden mt-6 text-center">
            <Button variant="outline" asChild>
              <Link to="/products">View All Products <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-foreground">Why Choose VorexCore?</h2>
          <p className="text-muted-foreground max-w-md mx-auto">We're Pakistan's most trusted electronics store</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item) => (
            <div key={item.title} className="card-hover group rounded-2xl border border-border bg-card p-6 glow-card text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:glow-blue transition-all duration-300">
                <item.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-sm font-bold mb-2 text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== CUSTOMER REVIEWS ========== */}
      <section className="bg-dark-section">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">What Our Customers Say</h2>
            <p className="text-[hsl(0_0%_55%)]">Real reviews from real people across Pakistan</p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="glass-dark rounded-2xl p-8 md:p-10 text-center">
              <Quote className="h-8 w-8 text-primary mx-auto mb-6 opacity-60" />
              <p className="text-lg md:text-xl leading-relaxed mb-6 text-[hsl(0_0%_85%)]">
                "{reviews[reviewIdx].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < reviews[reviewIdx].rating ? "text-[hsl(45_100%_55%)] fill-[hsl(45_100%_55%)]" : "text-[hsl(0_0%_30%)]"}`}
                  />
                ))}
              </div>
              <p className="font-semibold text-[hsl(0_0%_90%)]">{reviews[reviewIdx].name}</p>
              <p className="text-sm text-[hsl(0_0%_50%)]">{reviews[reviewIdx].city}</p>
            </div>

            {/* Nav buttons */}
            <div className="flex justify-center gap-3 mt-6">
              <Button variant="outline" size="icon" onClick={prevReview} className="rounded-full border-[hsl(0_0%_25%)] text-[hsl(0_0%_70%)] hover:bg-[hsl(0_0%_100%/0.05)] h-10 w-10">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setReviewIdx(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === reviewIdx ? "w-6 bg-primary" : "w-2 bg-[hsl(0_0%_30%)]"}`}
                  />
                ))}
              </div>
              <Button variant="outline" size="icon" onClick={nextReview} className="rounded-full border-[hsl(0_0%_25%)] text-[hsl(0_0%_70%)] hover:bg-[hsl(0_0%_100%/0.05)] h-10 w-10">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section className="container mx-auto px-4 py-20">
        <div className="relative rounded-3xl overflow-hidden bg-primary p-12 md:p-16 text-center">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent/30 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-[hsl(0_0%_100%/0.1)] blur-[80px]" />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Upgrade Your Tech?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto text-lg">
              Join thousands of satisfied customers shopping the latest gear at VorexCore.
            </p>
            <Button size="lg" className="bg-[hsl(0_0%_100%)] text-foreground hover:bg-[hsl(0_0%_95%)] shadow-lg px-8 h-12 text-base font-semibold" asChild>
              <Link to="/auth">Create Free Account <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-dark-section border-t border-[hsl(0_0%_15%)]">
        <div className="container mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="font-display text-sm font-bold text-primary-foreground">V</span>
                </div>
                <span className="font-display text-lg font-bold tracking-wider">
                  VOREX<span className="text-primary">CORE</span>
                </span>
              </div>
              <p className="text-sm text-[hsl(0_0%_50%)] leading-relaxed">
                Pakistan's premium electronics destination. Authentic products, fast delivery, and unbeatable prices.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-sm font-bold mb-4 tracking-wider">QUICK LINKS</h4>
              <ul className="space-y-2 text-sm text-[hsl(0_0%_50%)]">
                <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
                <li><Link to="/auth" className="hover:text-primary transition-colors">Sign In</Link></li>
                <li><Link to="/orders" className="hover:text-primary transition-colors">Track Order</Link></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-display text-sm font-bold mb-4 tracking-wider">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-[hsl(0_0%_50%)]">
                <li>Cash on Delivery Available</li>
                <li>7-Day Easy Returns</li>
                <li>Genuine Products Only</li>
              </ul>
            </div>

            {/* Trust Badges */}
            <div>
              <h4 className="font-display text-sm font-bold mb-4 tracking-wider">TRUSTED BY</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: BadgeCheck, label: "Original" },
                  { icon: Lock, label: "Secure" },
                  { icon: Truck, label: "Fast" },
                  { icon: Shield, label: "Protected" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-1.5 glass-dark rounded-lg px-3 py-2 text-xs">
                    <b.icon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-[hsl(0_0%_60%)]">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[hsl(0_0%_15%)] pt-6 text-center text-sm text-[hsl(0_0%_40%)]">
            © 2026 VorexCore Electronics. All rights reserved. | Made for Pakistan 🇵🇰
          </div>
        </div>
      </footer>
    </div>
  );
}
