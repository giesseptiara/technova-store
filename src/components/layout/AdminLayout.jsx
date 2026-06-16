import AdminSidebar from "../components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}) {
  return (
    <div className="flex">

      <AdminSidebar />

      <main
        className="
        flex-1
        p-8
        bg-slate-100
        min-h-screen
        "
      >
        {children}
      </main>

    </div>
  );
}