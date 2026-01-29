"use client";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/hooks/use-cart";
import { formatRupiah, cn } from "@/lib/utils"; // Jangan lupa import cn
import { Trash2, Plus, Minus, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react"; 
import { processTransaction } from "../action"; 
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react"; 
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export default function CartSidebar() {
  const { items, removeItem, increaseQty, decreaseQty, clearCart, getTotalPrice } = useCartStore(); 
  const totalPrice = getTotalPrice();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); // State buka-tutup

  const router = useRouter(); 

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setIsLoading(true);

    try {
      // Pastikan path import 'processTransaction' benar ya
      const result = await processTransaction(items, totalPrice);

      if (result.success) {
        toast.success("✅ " + result.message);
        clearCart();
        router.refresh(); 
      } else {
        toast.error("❌ " + result.message);
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className={cn(
        "bg-white border-l h-full flex flex-col shadow-xl transition-all duration-300 relative z-10",
        isCollapsed ? "w-[60px]" : "w-[350px]" // Logika lebar: Kuncup vs Lebar
      )}
    >
      {/* --- TOMBOL TOGGLE --- */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-6 bg-white border border-slate-200 rounded-full h-6 w-6 text-slate-400 hover:text-primary shadow-sm z-50"
      >
        {/* Logika Panah: Kalau kuncup, panah ke Kiri (<) biar seolah narik keluar */}
        {isCollapsed ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </Button>


      {/* --- KONTEN SAAT TERTUTUP (COLLAPSED VIEW) --- */}
      {isCollapsed && (
        <div className="flex flex-col items-center py-4 gap-9 animate-in fade-in duration-300">
          <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(false)}>
            <ShoppingCart className="h-6 w-6 text-primary" />
          </Button>
          
          <Badge className="bg-primary text-xs h-6 w-6 flex items-center justify-center rounded-full p-0">
            {items.length}
          </Badge>

          {/* Teks Vertikal Total Harga */}
          <div className="writing-mode-vertical-rl rotate-90 text-xs font-bold text-slate-500 tracking-wider mt-4 whitespace-nowrap">
             {formatRupiah(totalPrice)}
          </div>
        </div>
      )}


      {/* --- KONTEN SAAT TERBUKA (NORMAL VIEW) --- */}
      {!isCollapsed && (
        <>
          <div className="p-4 border-b bg-slate-50 whitespace-nowrap">
            <h2 className="text-xl font-bold flex items-center gap-2">
              🛒 Keranjang
              <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                {items.length} Item
              </span>
            </h2>
          </div>

          {/* LIST BARANG */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-2">
                <div className="text-4xl">🌵</div>
                <p>Belum ada barang</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-white border rounded-lg p-3 shadow-sm animate-in slide-in-from-right-2">
                  <div className="flex-1 min-w-0 mr-2"> {/* min-w-0 biar text truncate jalan */}
                    <p className="font-medium text-sm line-clamp-1" title={item.name}>{item.name}</p>
                    <p className="text-primary font-bold text-sm">
                      {formatRupiah(item.price * item.quantity)}
                    </p>
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center gap-1">
                    <Button 
                        variant="outline" size="icon" className="h-7 w-7 shrink-0"
                        onClick={() => decreaseQty(item.id)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    
                    <span className="text-sm w-5 text-center font-bold tabular-nums">
                        {item.quantity}
                    </span>
                    
                    <Button 
                        variant="outline" size="icon" className="h-7 w-7 shrink-0"
                        onClick={() => increaseQty(item.id)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FOOTER TOTAL */}
          <div className="p-4 border-t bg-slate-50 whitespace-nowrap">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500">Total Tagihan</span>
              <span className="text-2xl font-bold text-primary">{formatRupiah(totalPrice)}</span>
            </div>
            
            <Button 
              size="lg" 
              className="w-full font-bold text-md" 
              disabled={items.length === 0 || isLoading}
              onClick={handleCheckout}
            >
              {isLoading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Proses...</>
              ) : (
                "Bayar Sekarang"
              )}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}