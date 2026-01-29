import { db } from "@/db";
import { products } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Masukkan data dummy
    await db.insert(products).values([
      { 
        name: "Kopi Susu Gula Aren", 
        price: 18000, 
        stock: 50, 
        sku: "KOPI-001",
        category: "Minuman",
        description: "Best seller, gula aren asli" 
      },
      { 
        name: "Indomie Goreng Telur", 
        price: 12000, 
        stock: 100, 
        sku: "FOOD-001", 
        category: "Makanan",
        description: "Pake telur setengah matang" 
      },
      { 
        name: "Es Teh Manis Jumbo", 
        price: 5000, 
        stock: 200, 
        sku: "MINUM-002", 
        category: "Minuman",
        description: "Gelas jumbo anti haus" 
      },
      { 
        name: "Roti Bakar Coklat Keju", 
        price: 15000, 
        stock: 20, 
        sku: "SNACK-001", 
        category: "Snack",
        description: "Rotinya tebal" 
      },
    ]);

    return NextResponse.json({ message: "Data dummy berhasil ditanam! 🌱" });
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}