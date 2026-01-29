"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/utils"; 
import { useCartStore } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string | null;
  sku: string | null;
  imageUrl: string | null;
};

export default function ProductItem({ product }: { product: Product }) {
    const addItem = useCartStore((state) => state.addItem);
    const isOutOfStock = product.stock === 0;
  
    return (
      <Card 
        onClick={() => !isOutOfStock && addItem(product)} 
        className={cn(
          "h-full flex flex-col justify-between transition-all duration-200 overflow-hidden", // tambah overflow-hidden biar gambar ga tembus border
          isOutOfStock 
            ? "opacity-50 cursor-not-allowed bg-slate-100" 
            : "hover:shadow-lg cursor-pointer hover:-translate-y-1 bg-white"
        )}
      >
        {/* GAMBAR KITA TARUH DI ATAS HEADER BIAR LEBIH CAKEP */}
        <div className="w-full h-36 bg-slate-200 relative">
            {product.imageUrl ? (
                <img 
                    src={product.imageUrl} // <--- Pake img tag beneran
                    alt={product.name}
                    className="w-full h-full object-cover" // object-cover biar gambar ga gepeng
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs bg-slate-100">
                    No Image
                </div>
            )}
        </div>

        <CardHeader className="p-4 pb-2">
          <div className="flex justify-between items-start">
            <Badge variant="secondary" className="mb-2 text-[10px]">
              {product.category || "Umum"}
            </Badge>
            
            {isOutOfStock ? (
               <Badge variant="destructive" className="px-2 text-[10px]">Habis</Badge>
            ) : product.stock <= 5 ? (
               <Badge variant="destructive" className="animate-pulse text-[10px]">Sisa {product.stock}</Badge>
            ) : (
               <Badge variant="outline" className="text-slate-500 border-slate-300 text-[10px]">
                 Stok: {product.stock}
               </Badge>
            )}
          </div>
  
          <CardTitle className="text-base font-bold line-clamp-2 leading-tight h-10">
            {product.name}
          </CardTitle>
          <p className="text-[10px] text-muted-foreground">{product.sku}</p>
        </CardHeader>
        
        {/* CardContent kita hapus aja karena gambarnya udah pindah ke atas */}
  
        <CardFooter className="p-4 pt-0 flex justify-between items-center mt-auto">
          <div className="text-md font-bold text-primary">
            {formatRupiah(product.price)} 
          </div>
          <Button 
              size="sm" 
              className="h-8 text-xs"
              disabled={isOutOfStock}
              onClick={(e) => {
                  e.stopPropagation();
                  addItem(product);
              }}
          >
              {isOutOfStock ? "Habis" : "Tambah"}
          </Button>
        </CardFooter>
      </Card>
    );
  }