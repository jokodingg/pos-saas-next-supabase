import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc } from "drizzle-orm";
import { formatRupiah } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default async function HistoryPage() {
  // --- THE MAGIC QUERY ---
  // Kita pake "db.query" bukan "db.select" biar gampang ambil relasi
  const data = await db.query.transactions.findMany({
    orderBy: [desc(transactions.createdAt)], // Urutkan terbaru diatas
    with: {
      items: true, // <--- INI KUNCINYA: Ambil detail barang sekaligus!
    },
  });

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Riwayat Transaksi</h1>
        <div className="text-sm text-slate-500">
          Total: <b>{data.length}</b> Transaksi
        </div>
      </div>

      <div className="border rounded-lg bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Detail Barang</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24 text-slate-500">
                  Belum ada transaksi sama sekali.
                </TableCell>
              </TableRow>
            ) : (
              data.map((trx: any) => (
                <TableRow key={trx.id}>
                  <TableCell className="font-mono text-xs">#{trx.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {/* Format Tanggal Indonesia */}
                        {new Date(trx.createdAt!).toLocaleDateString("id-ID", {
                            day: "numeric", month: "long", year: "numeric"
                        })}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(trx.createdAt!).toLocaleTimeString("id-ID", {
                            hour: "2-digit", minute: "2-digit"
                        })} WIB
                      </span>
                    </div>
                  </TableCell>
                  
                  {/* KOLOM DETAIL BARANG */}
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {trx.items.map((item: any) => (
                        <Badge key={item.id} variant="secondary" className="text-xs font-normal">
                          {item.quantity}x {item.productName}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell className="font-bold">
                    {formatRupiah(trx.totalAmount)}
                  </TableCell>
                  
                  <TableCell className="text-right">
                    <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                      {trx.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}