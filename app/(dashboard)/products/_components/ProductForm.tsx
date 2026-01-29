"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2, Pencil } from "lucide-react"; // Tambah icon Pencil
import { createProduct, updateProduct } from "../actions"; // Import updateProduct
import { toast } from "sonner";

// Type data produk
type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
    category: string | null;
    sku: string | null;
    imageUrl: string | null;
};

// Tambahkan props optional
export default function ProductForm({ productToEdit }: { productToEdit?: Product }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Tentukan Mode: Create atau Edit?
  const isEditMode = !!productToEdit;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);

    try {
      let result;
      if (isEditMode && productToEdit) {
        // Panggil Action UPDATE
        // Kita butuh ID dan URL lama buat logic update
        result = await updateProduct(productToEdit.id, formData, productToEdit.imageUrl);
      } else {
        // Panggil Action CREATE
        result = await createProduct(formData);
      }

      if (result.success) {
        toast.success("✅ " + result.message);
        setOpen(false);
      } else {
        toast.error("❌ " + result.message);
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {/* Kalau Edit Mode, tombolnya beda (Icon Pencil Kecil) */}
        {isEditMode ? (
            <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                <Pencil className="h-4 w-4" />
            </Button>
        ) : (
            <Button>
                <Plus className="mr-2 h-4 w-4" /> Tambah Produk
            </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Produk" : "Tambah Produk Baru"}</DialogTitle>
          <DialogDescription>
            {isEditMode ? "Ubah detail produk di bawah ini." : "Isi detail produk baru."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          
          <div className="grid gap-2">
            <Label htmlFor="name">Nama Produk</Label>
            <Input 
                id="name" name="name" required 
                defaultValue={productToEdit?.name} // Isi otomatis kalau edit
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="price">Harga (Rp)</Label>
              <Input 
                id="price" name="price" type="number" required 
                defaultValue={productToEdit?.price} 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="stock">Stok</Label>
              <Input 
                id="stock" name="stock" type="number" required 
                defaultValue={productToEdit?.stock} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="category">Kategori</Label>
              <Input 
                id="category" name="category" 
                defaultValue={productToEdit?.category || ""} 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sku">SKU / Kode</Label>
              <Input 
                id="sku" name="sku" 
                defaultValue={productToEdit?.sku || ""} 
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="image">
                Foto Produk {isEditMode && "(Biarkan kosong jika tidak diganti)"}
            </Label>
            <Input id="image" name="image" type="file" accept="image/*" />
          </div>

          <DialogFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Proses...</>
              ) : (
                isEditMode ? "Simpan Perubahan" : "Simpan Produk"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}