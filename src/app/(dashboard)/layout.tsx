import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full bg-white dark:bg-gray-900 text-black dark:text-white">
      <Sidebar />
      <main className="flex-1 h-full">{children}</main>
    </div>
  );
}
