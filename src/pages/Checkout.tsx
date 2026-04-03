import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCartStore } from "@/lib/cart-store";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        toast({ title: "Please sign in to checkout", variant: "destructive" });
        navigate("/auth");
        return;
      }
      setUser(session.user);
      setEmail(session.user.email || "");
      setName(session.user.user_metadata?.full_name || "");
    });
  }, []);

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // Strip the "data:image/png;base64," prefix since Resend just needs the base64 string
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    if (paymentMethod === 'online' && !screenshotFile) {
      toast({ title: "Please upload a payment screenshot", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      let screenshotBase64 = null;
      if (screenshotFile) {
        if (screenshotFile.size > 5 * 1024 * 1024) {
          throw new Error("File size must be less than 5MB");
        }
        screenshotBase64 = await convertFileToBase64(screenshotFile);
      }

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          total_amount: total(),
          customer_name: name,
          customer_email: email,
          shipping_address: address,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      // Send email notification via edge function
      await supabase.functions.invoke("send-order-email", {
        body: { 
          orderId: order.id, 
          customerName: name, 
          customerEmail: email, 
          phone,
          paymentMethod,
          screenshotBase64,
          screenshotName: screenshotFile?.name,
          items, 
          total: total(), 
          address 
        },
      });

      clearCart();
      toast({ title: "Order placed!", description: "You'll receive a confirmation email." });
      navigate("/orders");
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setScreenshotFile(e.target.files[0]);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Your cart is empty.</p>
        <Button className="mt-4" onClick={() => navigate("/products")}>Browse Products</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

      <div className="rounded-lg border border-border bg-card p-4 mb-6 space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>{item.name} x{item.quantity}</span>
            <span className="text-primary">PKR {(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t border-border pt-2 flex justify-between font-display font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">PKR {total().toFixed(2)}</span>
        </div>
      </div>

      <form onSubmit={handleOrder} className="space-y-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="address">Shipping Address</Label>
          <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} />
        </div>

        <div className="pt-4 space-y-4 border-t border-border">
          <Label className="text-lg font-bold">Payment Method</Label>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cod" id="cod" />
              <Label htmlFor="cod">Cash on Delivery</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="online" id="online" />
              <Label htmlFor="online">Online Payment</Label>
            </div>
          </RadioGroup>
        </div>

        {paymentMethod === 'online' && (
          <div className="bg-muted p-4 rounded-lg space-y-4 border border-border">
            <div>
              <p className="font-semibold text-sm">Please transfer the total amount to the following account:</p>
              <ul className="text-sm mt-2 space-y-1">
                <li><strong>Bank:</strong> SadaPay</li>
                <li><strong>Name:</strong> Umar Zafar</li>
                <li><strong>Number:</strong> 03104703131</li>
              </ul>
            </div>
            
            <div className="space-y-2 border-t border-border pt-4 mt-4">
              <Label htmlFor="screenshot">Upload Payment Screenshot</Label>
              <Input 
                id="screenshot" 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange}
                required={paymentMethod === 'online'} 
              />
              <p className="text-xs text-muted-foreground">Max file size 5MB.</p>
            </div>
          </div>
        )}

        <Button type="submit" className="w-full mt-6" size="lg" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </Button>
      </form>
    </div>
  );
}
