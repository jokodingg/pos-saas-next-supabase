import { db } from "@/db";
import { products } from "@/db/schema";
import ProductItem from "./_components/ProductItem";
import CartSidebar from "./_components/CartSidebar"; 
import { desc, eq, and } from "drizzle-orm";

export default async function PosPage() {
    const allProducts = await db
      .select()
      .from(products)
      .where(eq(products.isAvailable, true))
      .orderBy(desc(products.createdAt));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* BAGIAN KIRI: List Produk */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Kasir Toko</h1>
          <p className="text-slate-500">Pilih produk untuk ditambahkan ke keranjang</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 pb-20">
          
          {allProducts.map((product: any) => (
            <ProductItem key={product.id} product={product} />
          ))}
          
        </div>
      </div>

      <CartSidebar /> 
    </div>
  );
}