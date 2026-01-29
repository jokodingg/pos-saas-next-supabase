"use server";

import { db } from "@/db";
import { products, transactionItems, transactions } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";

export async function processTransaction(cartItems: any[], totalAmount: number, paymentMethod: string = "CASH") {
  try {
    // KITA MULAI TRANSAKSI DATABASE (ACID)
    // Kalau ada satu baris error di dalam sini, semua perubahan dibatalkan (Rollback).
    await db.transaction(async (tx: any) => {
      
      // 1. Buat Header Transaksi
      const [newTransaction] = await tx.insert(transactions).values({
        totalAmount: totalAmount,
        paymentMethod: paymentMethod,
        status: "COMPLETED",
      }).returning(); // Kita butuh ID transaksi baru ini

      // 2. Loop setiap barang di keranjang
      for (const item of cartItems) {
        // a. Masukkan ke tabel detail (transaction_items)
        await tx.insert(transactionItems).values({
          transactionId: newTransaction.id,
          productId: item.id,
          productName: item.name,      // Snapshot nama saat ini
          productPrice: item.price,    // Snapshot harga saat ini
          quantity: item.quantity,
        });

        // b. Potong Stok di tabel products
        // (Stok sekarang - Qty beli)
        await tx
          .update(products)
          .set({ 
            stock: sql`${products.stock} - ${item.quantity}` 
          })
          .where(eq(products.id, item.id));
      }
    });

    // 3. Refresh halaman biar stok di layar update
    revalidatePath("/pos");
    
    return { success: true, message: "Transaksi berhasil disimpan!" };

  } catch (error) {
    console.error("Transaction Error:", error);
    return { success: false, message: "Gagal menyimpan transaksi." };
  }
}