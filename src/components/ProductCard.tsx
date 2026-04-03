import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  sku: string;
  image_url: string | null;
  stock: number;
}

export default function ProductCard({ id, name, price, sku, image_url, stock }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toast } = useToast();

  const handleAdd = () => {
    addItem({ id, name, price, image_url, sku });
    toast({ title: "Added to cart", description: name });
  };

  return (
    <div className="group card-hover rounded-2xl border border-border bg-card overflow-hidden glow-card">
      <div className="aspect-square overflow-hidden bg-muted relative">
        {image_url ? (
          <img src={image_url} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground text-sm">No Image</div>
        )}
        {stock <= 3 && stock > 0 && (
          <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-1 rounded-md">
            Only {stock} left!
          </div>
        )}
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-foreground truncate text-sm">{name}</h3>
        <p className="text-xs text-muted-foreground">SKU: {sku}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-display font-bold text-primary">PKR {price.toLocaleString()}</span>
          {stock > 0 ? (
            <span className="text-[10px] font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">In Stock</span>
          ) : (
            <span className="text-[10px] font-semibold text-destructive bg-destructive/10 px-2 py-0.5 rounded-full">Sold Out</span>
          )}
        </div>
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 btn-glow" size="sm" disabled={stock <= 0} onClick={handleAdd}>
          <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
        </Button>
      </div>
    </div>
  );
}
