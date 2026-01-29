import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Store, Package, Receipt, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Jokoding POS System
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Sistem Kasir Modern untuk UMKM Masa Depan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* MENU KASIR */}
          <Link href="/pos" className="group">
            <Card className="h-full hover:shadow-xl transition-all duration-300 border-blue-200 hover:border-blue-500 cursor-pointer">
              <CardHeader>
                <Store className="w-12 h-12 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Aplikasi Kasir</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-500">
                Masuk ke halaman penjualan (POS) untuk memproses transaksi.
                <div className="mt-4 flex items-center text-blue-600 font-bold text-sm">
                  Buka Kasir <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* MENU GUDANG */}
          <Link href="/products" className="group">
            <Card className="h-full hover:shadow-xl transition-all duration-300 border-orange-200 hover:border-orange-500 cursor-pointer">
              <CardHeader>
                <Package className="w-12 h-12 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Master Produk</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-500">
                Kelola stok, harga, dan update katalog barang dagangan.
                <div className="mt-4 flex items-center text-orange-600 font-bold text-sm">
                  Kelola Gudang <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* MENU LAPORAN */}
          <Link href="/transactions" className="group">
            <Card className="h-full hover:shadow-xl transition-all duration-300 border-green-200 hover:border-green-500 cursor-pointer">
              <CardHeader>
                <Receipt className="w-12 h-12 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
                <CardTitle>Laporan Transaksi</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-500">
                Lihat riwayat penjualan dan omzet toko secara detail.
                <div className="mt-4 flex items-center text-green-600 font-bold text-sm">
                  Cek Laporan <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="text-center text-sm text-slate-400 mt-10">
          &copy; 2026 Jokoding Project. All rights reserved.
        </div>
      </div>
    </div>
  );
}