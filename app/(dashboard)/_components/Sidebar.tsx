"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Buat tau lagi di menu mana (Active State)
import { Store, Receipt, Package, ChevronLeft, ChevronRight, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname(); // URL sekarang

  // Daftar Menu biar kodingan bersih (DRY)
  const menuItems = [
    { 
      label: "Kasir (POS)", 
      href: "/pos", 
      icon: Store 
    },
    { 
      label: "Riwayat Transaksi", 
      href: "/transactions", 
      icon: Receipt 
    },
    { 
      label: "Produk", 
      href: "/products", 
      icon: Package,
    },
  ];

  return (
    <aside 
      className={cn(
        "bg-slate-900 text-white h-screen sticky top-0 left-0 transition-all duration-300 flex flex-col z-20 shadow-xl",
        isCollapsed ? "w-[80px]" : "w-64" // Logika lebar sidebar
      )}
    >
      {/* 1. HEADER & TOGGLE BUTTON */}
      <div className="relative p-4 flex items-center justify-center border-b border-slate-700 h-16">
        {/* Judul (Hilang kalau collapsed) */}
        {!isCollapsed && (
          <h1 className="text-xl font-bold flex items-center gap-2 whitespace-nowrap overflow-hidden animate-in fade-in duration-300">
            <LayoutDashboard className="text-blue-400" /> Jokoding
          </h1>
        )}
        
        {/* Logo kalau collapsed (Muncul kalau collapsed) */}
        {isCollapsed && <LayoutDashboard className="text-blue-400 animate-in fade-in" />}

        {/* Tombol Buka Tutup (Posisi Absolute di garis batas) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-6 bg-slate-800 border border-slate-600 rounded-full h-6 w-6 text-slate-300 hover:bg-slate-700 hover:text-white z-50"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </Button>
      </div>

      {/* 2. MENU ITEMS */}
      <nav className="flex-1 p-2 space-y-2 mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative",
                // Styling Active State
                isActive 
                  ? "bg-blue-600 text-white shadow-md" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white",
                // Styling kalau Collapsed: Center icon
                isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon size={22} className={cn(isActive ? "text-white" : "text-slate-400 group-hover:text-white")} />
              
              {/* Text Label */}
              {!isCollapsed && (
                <span className="font-medium whitespace-nowrap overflow-hidden animate-in slide-in-from-left-2 fade-in duration-200">
                  {item.label}
                </span>
              )}

              {/* Tooltip Manual kalau lagi Collapsed (Biar tau itu tombol apa) */}
              {isCollapsed && (
                <div className="absolute left-14 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none border border-slate-700">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* 3. FOOTER */}
      <div className="p-4 border-t border-slate-700">
        {!isCollapsed ? (
             <div className="text-xs text-slate-500 text-center animate-in fade-in">
                &copy; 2026 Jokoding
             </div>
        ) : (
            <div className="text-center text-xs text-slate-600">©</div>
        )}
      </div>
    </aside>
  );
}