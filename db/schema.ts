import { pgTable, serial, text, integer, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// --- TABLE: PRODUCTS ---
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sku: text("sku").unique(), // Barcode
  description: text("description"),
  price: integer("price").notNull().default(0), // Simpan dalam Rupiah penuh (Rp 15.000 = 15000)
  stock: integer("stock").notNull().default(0),
  isAvailable: boolean("is_available").notNull().default(true),
  category: text("category").default("General"), // Kategori simpel dulu
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// --- TABLE: TRANSACTIONS (Header) ---
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id"), // Nanti link ke Supabase Auth User ID
  totalAmount: integer("total_amount").notNull().default(0),
  paymentMethod: text("payment_method").notNull().default("CASH"), // CASH, QRIS
  status: text("status").notNull().default("COMPLETED"), // COMPLETED, VOID
  createdAt: timestamp("created_at").defaultNow(),
});

// --- TABLE: TRANSACTION ITEMS (Detail) ---
export const transactionItems = pgTable("transaction_items", {
  id: serial("id").primaryKey(),
  transactionId: integer("transaction_id").references(() => transactions.id).notNull(),
  productId: integer("product_id").references(() => products.id), // Bisa null kalau produk dihapus
  
  // SNAPSHOT DATA (PENTING!)
  // Kita simpan nama & harga SAAT transaksi terjadi.
  // Jadi kalau master barang diubah, history transaksi tetap aman.
  productName: text("product_name").notNull(), 
  productPrice: integer("product_price").notNull(),
  
  quantity: integer("quantity").notNull().default(1),
});

// --- RELATIONS (Buat Drizzle Query Enak) ---
export const transactionsRelations = relations(transactions, ({ many }) => ({
  items: many(transactionItems),
}));

export const transactionItemsRelations = relations(transactionItems, ({ one }) => ({
  transaction: one(transactions, {
    fields: [transactionItems.transactionId],
    references: [transactions.id],
  }),
  product: one(products, {
    fields: [transactionItems.productId],
    references: [products.id],
  }),
}));