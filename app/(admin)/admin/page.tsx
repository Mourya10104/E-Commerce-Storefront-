"use client";

import { useOrdersStore } from "@/store/orders";
import { Price } from "@/components/shop/Price";
import { ShoppingBag, TrendingUp, Users, Star, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const { orders } = useOrdersStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalSales = orders.length;

  const stats = [
    { name: "Total Revenue", value: totalRevenue, icon: TrendingUp, trend: "+12.5%", isPrice: true },
    { name: "Total Orders", value: totalSales, icon: ShoppingBag, trend: "+5.2%", isPrice: false },
    { name: "Active Customers", value: "1,284", icon: Users, trend: "+8.1%", isPrice: false },
    { name: "Store Rating", value: "4.9", icon: Star, trend: "+0.2%", isPrice: false },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-black text-primary dark:text-white logo tracking-tight mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">
          Welcome back to your command center.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-stone-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 bg-stone-50 dark:bg-gray-800 rounded-2xl group-hover:scale-110 transition-transform">
                <stat.icon className="h-6 w-6 text-accent" />
              </div>
              <span className="flex items-center text-[10px] font-black text-green-500 bg-green-50 dark:bg-green-950/20 px-3 py-1 rounded-full uppercase tracking-tighter">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.name}</p>
              {stat.isPrice ? (
                <Price amount={stat.value as number} className="text-3xl font-black text-primary dark:text-white" />
              ) : (
                <p className="text-3xl font-black text-primary dark:text-white font-mono">{stat.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-10 rounded-[3rem] border border-stone-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-black text-primary dark:text-white mb-8 italic font-serif">Recent Orders</h2>
          <div className="space-y-6 text-center py-12">
             <ShoppingBag className="h-12 w-12 text-stone-100 dark:text-gray-800 mx-auto mb-4" />
             <p className="text-sm font-bold text-gray-400">Order stream visualization coming soon.</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-10 rounded-[3rem] border border-stone-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-black text-primary dark:text-white mb-8 italic font-serif">Customer Insights</h2>
          <div className="space-y-6 text-center py-12">
             <Users className="h-12 w-12 text-stone-100 dark:text-gray-800 mx-auto mb-4" />
             <p className="text-sm font-bold text-gray-400">Demographic data processing...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
