import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { desc } from "drizzle-orm";
import { formatRupiah } from "@/lib/utils";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import ProductForm from "./_components/ProductForm";
import DeleteButton from "./_components/DeleteButton";
import StatusToggle from "./_components/StatusToggle";

export default async function ProductsPage() {
    const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));
  
    return (
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Master Produk</h1>
          {/* Form Mode CREATE (Tanpa Props) */}
          <ProductForm /> 
        </div>
  
        <div className="bg-white rounded-lg border shadow-sm">
           <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>Produk</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Stok</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {allProducts.map((prod: any) => (
                      <TableRow key={prod.id} className={!prod.isAvailable ? "bg-slate-50 opacity-70" : ""}>
                          <TableCell className="font-medium">
                              <div className="flex items-center gap-3">
                                  {/* Thumbnail Logic (Sama kayak ProductItem) */}
                                  <div className="h-10 w-10 rounded bg-slate-100 overflow-hidden relative">
                                      {prod.imageUrl ? (
                                          <img src={prod.imageUrl} alt={prod.name} className="h-full w-full object-cover" />
                                      ) : (
                                          <div className="h-full w-full flex items-center justify-center text-xs text-slate-400">No</div>
                                      )}
                                  </div>
                                  {prod.name}
                              </div>
                          </TableCell>
                          <TableCell>{prod.category}</TableCell>
                          <TableCell>
                              <StatusToggle id={prod.id} isAvailable={prod.isAvailable} />
                          </TableCell>
                          <TableCell>{formatRupiah(prod.price)}</TableCell>
                          <TableCell>{prod.stock}</TableCell>
                          
                          {/* KOLOM AKSI */}
                          <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                  {/* Form Mode EDIT (Pass data produk) */}
                                  <ProductForm productToEdit={prod} />
                                  
                                  {/* Tombol Delete */}
                                  <DeleteButton id={prod.id} imageUrl={prod.imageUrl} />
                              </div>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
           </Table>
        </div>
      </div>
    );
  }