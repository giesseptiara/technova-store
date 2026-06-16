import AdminSidebar from "../components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-100 flex">

      <AdminSidebar />

      <main
        className="
        flex-1
        overflow-y-auto
        "
      >
        <div className="p-8">
          {children}
        </div>
      </main>

    </div>
  );
}