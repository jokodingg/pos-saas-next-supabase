"use server";

import { db } from "@/db";
import { products } from "@/db/schema";
import { createClient } from "@supabase/supabase-js"; // Kita butuh client manual buat Storage
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { eq } from "drizzle-orm";

// 1. Schema Validasi (Aturan Input)
const productSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 huruf"),
  price: z.coerce.number().min(100, "Harga minimal 100 perak"), // coerce: paksa string jadi angka
  stock: z.coerce.number().min(0, "Stok gaboleh minus"),
  category: z.string().optional(),
  sku: z.string().optional(),
});

// Setup Supabase Client khusus buat upload (Bypass RLS Drizzle)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function createProduct(formData: FormData) {
  try {
    // A. Ambil data text
    const rawData = {
      name: formData.get("name"),
      price: formData.get("price"),
      stock: formData.get("stock"),
      category: formData.get("category"),
      sku: formData.get("sku"),
    };

    // B. Validasi data text
    const validatedFields = productSchema.safeParse(rawData);
    if (!validatedFields.success) {
      return { success: false, message: "Input tidak valid", errors: validatedFields.error.flatten() };
    }

    // C. Handle Gambar (Bagian Tersulit)
    const imageFile = formData.get("image") as File;
    let imageUrl = null;

    if (imageFile && imageFile.size > 0) {
        // Cek ukuran (maks 2MB)
        if (imageFile.size > 2 * 1024 * 1024) {
            return { success: false, message: "Gambar maksimal 2MB" };
        }
        const fileName = `${Date.now()}_${imageFile.name.replaceAll(" ", "_")}`;

        // Upload ke Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from("products") 
            .upload(fileName, imageFile);

        if (uploadError) throw uploadError;

        // Dapetin Public URL
        const { data: urlData } = supabase.storage
            .from("products")
            .getPublicUrl(fileName);
            
        imageUrl = urlData.publicUrl;
    }

    // D. Simpan ke Database (Drizzle)
    await db.insert(products).values({
      name: validatedFields.data.name,
      price: validatedFields.data.price,
      stock: validatedFields.data.stock,
      category: validatedFields.data.category || "General",
      sku: validatedFields.data.sku,
      imageUrl: imageUrl, // URL dari Supabase tadi
    });

    revalidatePath("/products");
    revalidatePath("/pos"); // Biar di kasir juga muncul
    
    return { success: true, message: "Produk berhasil disimpan!" };

  } catch (error) {
    console.error("Upload Error:", error);
    return { success: false, message: "Gagal menyimpan produk" };
  }
}

export async function deleteProduct(id: number, imageUrl: string | null) {
    try {
      if (imageUrl) {
        const fileName = imageUrl.split("/").pop(); 
        if (fileName) {
          await supabase.storage.from("products").remove([fileName]);
        }
      }
  
      // 2. Hapus Data dari DB
      await db.delete(products).where(eq(products.id, id));
  
      revalidatePath("/products");
      revalidatePath("/pos");
      return { success: true, message: "Produk berhasil dihapus" };
    } catch (error) {
      return { success: false, message: "Gagal menghapus produk" };
    }
  }

  export async function updateProduct(id: number, formData: FormData, oldImageUrl: string | null) {
    try {
      const rawData = {
        name: formData.get("name"),
        price: formData.get("price"),
        stock: formData.get("stock"),
        category: formData.get("category"),
        sku: formData.get("sku"),
      };
  
      // Validasi (Reuse schema yang sama kayak create)
      const validatedFields = productSchema.safeParse(rawData);
      if (!validatedFields.success) {
        return { success: false, message: "Input tidak valid" };
      }
  
      let finalImageUrl = oldImageUrl; // Default: Pake gambar lama
  
      // Cek apakah user upload gambar baru?
      const imageFile = formData.get("image") as File;
      if (imageFile && imageFile.size > 0) {
          // 1. Upload Gambar Baru
          const fileName = `${Date.now()}_${imageFile.name.replaceAll(" ", "_")}`;
          const { error: uploadError } = await supabase.storage.from("products").upload(fileName, imageFile);
          
          if (uploadError) throw uploadError;
  
          // 2. Dapetin URL Baru
          const { data: urlData } = supabase.storage.from("products").getPublicUrl(fileName);
          finalImageUrl = urlData.publicUrl;
  
          // 3. Hapus Gambar Lama (Biar sampah ga numpuk)
          if (oldImageUrl) {
              const oldFileName = oldImageUrl.split("/").pop();
              if (oldFileName) await supabase.storage.from("products").remove([oldFileName]);
          }
      }
  
      // Update Database
      await db.update(products).set({
        name: validatedFields.data.name,
        price: validatedFields.data.price,
        stock: validatedFields.data.stock,
        category: validatedFields.data.category,
        sku: validatedFields.data.sku,
        imageUrl: finalImageUrl,
        updatedAt: new Date(), // Update timestamp
      }).where(eq(products.id, id));
  
      revalidatePath("/products");
      revalidatePath("/pos");
      return { success: true, message: "Produk berhasil diupdate!" };
  
    } catch (error) {
      console.error(error);
      return { success: false, message: "Gagal update produk" };
    }
  }

  export async function toggleProductStatus(id: number, currentStatus: boolean) {
    try {
      await db
        .update(products)
        .set({ isAvailable: !currentStatus }) // Balik statusnya (True jadi False, vice versa)
        .where(eq(products.id, id));
  
      revalidatePath("/products");
      revalidatePath("/pos"); // Refresh kasir juga biar instan hilang/muncul
      return { success: true, message: "Status produk diubah" };
    } catch (error) {
      return { success: false, message: "Gagal mengubah status" };
    }
  }