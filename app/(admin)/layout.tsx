import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/shop/ThemeToggle";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "Administrator") {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen bg-stone-50 dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-stone-100 dark:border-gray-800 flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary dark:bg-accent rounded-xl">
              <ShoppingBag className="h-5 w-5 text-white dark:text-primary" />
            </div>
            <span className="text-xl font-black text-primary dark:text-white logo tracking-tight">
              Admin.
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
            { name: "Customers", href: "/admin/customers", icon: Users },
            { name: "Storefront", href: "/", icon: ArrowLeft },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary dark:hover:text-accent hover:bg-stone-50 dark:hover:bg-gray-800 rounded-2xl transition-all"
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-stone-100 dark:border-gray-800 space-y-4">
          <div className="flex items-center justify-between px-2">
             <ThemeToggle />
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-2xl transition-all cursor-pointer">
            <LogOut className="h-4 w-4" />
            Sign Out
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-auto">
        {children}
      </main>
    </div>
  );
}
