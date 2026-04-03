import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Pencil, Plus, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Category form
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // Product form
  const [prodName, setProdName] = useState("");
  const [prodSku, setProdSku] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodStock, setProdStock] = useState("");
  const [prodCategory, setProdCategory] = useState("");
  const [prodImageFile, setProdImageFile] = useState<File | null>(null);
  const [prodImagePreview, setProdImagePreview] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) { navigate("/auth"); return; }
      const { data } = await supabase.rpc('has_role', { _user_id: session.user.id, _role: 'admin' });
      if (!data) { navigate("/"); toast({ title: "Access denied", variant: "destructive" }); return; }
      setIsAdmin(true);
      loadData();
    });
  }, []);

  const loadData = async () => {
    const [cats, prods, ords] = await Promise.all([
      supabase.from("categories").select("*").order("name"),
      supabase.from("products").select("*, categories(name)").order("created_at", { ascending: false }),
      supabase.from("orders").select("*, order_items(*)").order("created_at", { ascending: false }),
    ]);
    setCategories(cats.data || []);
    setProducts(prods.data || []);
    setOrders(ords.data || []);
  };

  const addCategory = async () => {
    if (!catName.trim()) return;
    const { error } = await supabase.from("categories").insert({ name: catName, description: catDesc });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Category added" });
    setCatName(""); setCatDesc("");
    loadData();
  };

  const deleteCategory = async (id: string) => {
    await supabase.from("categories").delete().eq("id", id);
    toast({ title: "Category deleted" });
    loadData();
  };

  const openProductForm = (product?: any) => {
    if (product) {
      setEditingProduct(product);
      setProdName(product.name);
      setProdSku(product.sku);
      setProdDesc(product.description || "");
      setProdPrice(String(product.price));
      setProdStock(String(product.stock));
      setProdCategory(product.category_id || "");
      setProdImageFile(null);
      setProdImagePreview(product.image_url || null);
    } else {
      setEditingProduct(null);
      setProdName(""); setProdSku(""); setProdDesc(""); setProdPrice(""); setProdStock(""); setProdCategory(""); setProdImageFile(null); setProdImagePreview(null);
    }
    setProductDialogOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProdImageFile(file);
      setProdImagePreview(URL.createObjectURL(file));
    }
  };

  const saveProduct = async () => {
    setUploading(true);
    try {
      let imageUrl = editingProduct?.image_url || null;

      if (prodImageFile) {
        const ext = prodImageFile.name.split(".").pop();
        const filePath = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(filePath, prodImageFile);
        if (uploadError) throw uploadError;
        const { data: urlData } = supabase.storage
          .from("product-images")
          .getPublicUrl(filePath);
        imageUrl = urlData.publicUrl;
      }

      const payload = {
        name: prodName,
        sku: prodSku,
        description: prodDesc,
        price: parseFloat(prodPrice) || 0,
        stock: parseInt(prodStock) || 0,
        category_id: prodCategory || null,
        image_url: imageUrl,
      };
      let error;
      if (editingProduct) {
        ({ error } = await supabase.from("products").update(payload).eq("id", editingProduct.id));
      } else {
        ({ error } = await supabase.from("products").insert(payload));
      }
      if (error) throw error;
      toast({ title: editingProduct ? "Product updated" : "Product added" });
      setProductDialogOpen(false);
      loadData();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const deleteProduct = async (id: string) => {
    await supabase.from("products").delete().eq("id", id);
    toast({ title: "Product deleted" });
    loadData();
  };

  if (isAdmin === null) return <div className="flex min-h-[60vh] items-center justify-center"><p className="text-muted-foreground">Checking access...</p></div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold mb-8">Manager Portal</h1>

      <Tabs defaultValue="products">
        <TabsList className="mb-6">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Products ({products.length})</h2>
            <Dialog open={productDialogOpen} onOpenChange={setProductDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => openProductForm()}><Plus className="h-4 w-4 mr-2" /> Add Product</Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-display">{editingProduct ? "Edit Product" : "New Product"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <div><Label>Name</Label><Input value={prodName} onChange={(e) => setProdName(e.target.value)} /></div>
                  <div><Label>SKU</Label><Input value={prodSku} onChange={(e) => setProdSku(e.target.value)} /></div>
                  <div><Label>Description</Label><Textarea value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><Label>Price</Label><Input type="number" step="0.01" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} /></div>
                    <div><Label>Stock</Label><Input type="number" value={prodStock} onChange={(e) => setProdStock(e.target.value)} /></div>
                  </div>
                  <div><Label>Category</Label>
                    <Select value={prodCategory} onValueChange={setProdCategory}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Product Image</Label>
                    <div className="mt-1 space-y-2">
                      {prodImagePreview && (
                        <img src={prodImagePreview} alt="Preview" className="h-24 w-24 object-cover rounded-md border border-border" />
                      )}
                      <label className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <Upload className="h-4 w-4" />
                        <span>{prodImageFile ? prodImageFile.name : "Choose image..."}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                      </label>
                    </div>
                  </div>
                  <Button className="w-full" onClick={saveProduct} disabled={uploading}>{uploading ? "Uploading..." : editingProduct ? "Update" : "Create"}</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left p-3 font-medium">Name</th>
                  <th className="text-left p-3 font-medium hidden md:table-cell">SKU</th>
                  <th className="text-left p-3 font-medium">Price</th>
                  <th className="text-left p-3 font-medium hidden md:table-cell">Stock</th>
                  <th className="text-left p-3 font-medium hidden md:table-cell">Category</th>
                  <th className="text-right p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-border">
                    <td className="p-3">{p.name}</td>
                    <td className="p-3 hidden md:table-cell text-muted-foreground">{p.sku}</td>
                    <td className="p-3 text-primary">PKR {Number(p.price).toFixed(2)}</td>
                    <td className="p-3 hidden md:table-cell">{p.stock}</td>
                    <td className="p-3 hidden md:table-cell text-muted-foreground">{(p as any).categories?.name || "—"}</td>
                    <td className="p-3 text-right space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => openProductForm(p)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteProduct(p.id)}><Trash2 className="h-4 w-4" /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-4">
          <h2 className="text-xl font-semibold">Categories</h2>
          <div className="flex gap-2">
            <Input placeholder="Category name" value={catName} onChange={(e) => setCatName(e.target.value)} />
            <Input placeholder="Description (optional)" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} />
            <Button onClick={addCategory}><Plus className="h-4 w-4 mr-1" /> Add</Button>
          </div>
          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                <div>
                  <p className="font-medium">{c.name}</p>
                  {c.description && <p className="text-xs text-muted-foreground">{c.description}</p>}
                </div>
                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteCategory(c.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          <h2 className="text-xl font-semibold">All Orders ({orders.length})</h2>
          {orders.map((order) => (
            <div key={order.id} className="rounded-lg border border-border bg-card p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">#{order.id.slice(0, 8)}</span>
                <Badge variant="secondary">{order.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{order.customer_name} • {order.customer_email}</p>
              <p className="text-xs text-muted-foreground">{order.shipping_address}</p>
              <div className="space-y-1">
                {order.order_items?.map((item: any) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.product_name} x{item.quantity}</span>
                    <span>PKR {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary">PKR {Number(order.total_amount).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
