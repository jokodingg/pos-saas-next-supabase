"use client";

import { Switch } from "@/components/ui/switch";
import { toggleProductStatus } from "../actions";
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function StatusToggle({ id, isAvailable }: { id: number, isAvailable: boolean }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleToggle(checked: boolean) {
    setIsLoading(true);
    try {
      // Optimistic UI: UI berubah dulu sebelum server selesai (opsional, tapi kita main aman aja pake loading)
      const result = await toggleProductStatus(id, isAvailable);
      if (result.success) {
        toast.success(checked ? "Produk Diaktifkan 🟢" : "Produk Disembunyikan ⚫");
      } else {
        toast.error("Gagal update status");
      }
    } catch {
      toast.error("Error sistem");
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <Loader2 className="h-5 w-5 animate-spin text-slate-400" />;
  }

  return (
    <div className="flex items-center gap-2">
      <Switch 
        checked={isAvailable} 
        onCheckedChange={handleToggle}
        className="data-[state=checked]:bg-green-600" // Biar warna hijau kalau aktif
      />
      <span className="text-xs text-slate-500">
        {isAvailable ? "Aktif" : "Arsip"}
      </span>
    </div>
  );
}