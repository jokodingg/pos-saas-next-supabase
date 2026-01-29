import Sidebar from "./_components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Pake Flex Container: Sidebar di kiri, Konten di kanan
    <div className="flex min-h-screen bg-slate-50">
      
      {/* Sidebar Smart (Client Component) */}
      <Sidebar />

      {/* Konten Utama (Otomatis ngisi sisa ruang / Flex-1) */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto h-screen relative">
        {children}
      </main>
      
    </div>
  );
}