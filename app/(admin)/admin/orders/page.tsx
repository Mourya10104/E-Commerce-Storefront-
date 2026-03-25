"use client";

import { useOrdersStore, Order } from "@/store/orders";
import { Price } from "@/components/shop/Price";
import { 
  Package, 
  Search, 
  MoreVertical, 
  CheckCircle2, 
  Truck, 
  Clock,
  Filter
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useOrdersStore();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "delivered": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "shipped": return <Truck className="h-4 w-4 text-blue-500" />;
      case "processing": return <Clock className="h-4 w-4 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-black text-primary dark:text-white logo tracking-tight mb-2">
          Order Management
        </h1>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">
          Monitor and update order fulfillment statuses.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 h-12 bg-white dark:bg-gray-900 border border-stone-100 dark:border-gray-800 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400 mr-2" />
          {["all", "processing", "shipped", "delivered"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                statusFilter === status 
                  ? "bg-primary text-white dark:bg-accent dark:text-primary shadow-lg" 
                  : "bg-white dark:bg-gray-900 text-gray-400 hover:text-primary dark:hover:text-white border border-stone-100 dark:border-gray-800"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] overflow-hidden border border-stone-100 dark:border-gray-800 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 dark:bg-gray-800/50 border-b border-stone-100 dark:border-gray-800">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Order ID</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Date</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Status</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Total</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-bold italic">
                  No orders found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-stone-50 dark:border-gray-800 last:border-none group hover:bg-stone-50/50 dark:hover:bg-gray-800/20 transition-colors">
                  <td className="px-8 py-6">
                    <span className="text-xs font-black text-primary dark:text-accent font-mono uppercase">{order.id}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                      {new Date(order.date).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest",
                        order.status === "delivered" ? "text-green-500" : 
                        order.status === "shipped" ? "text-blue-500" : "text-amber-500"
                      )}>
                        {order.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <Price amount={order.total} className="text-sm font-black text-primary dark:text-white" />
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       {order.status !== "delivered" && (
                         <Button 
                           size="sm" 
                           variant="outline" 
                           onClick={() => updateOrderStatus(order.id, order.status === "processing" ? "shipped" : "delivered")}
                           className="text-[8px] font-black uppercase tracking-tighter h-8 px-4"
                         >
                           Move to {order.status === "processing" ? "Shipped" : "Delivered"}
                         </Button>
                       )}
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-primary transition-colors">
                          <MoreVertical className="h-4 w-4" />
                       </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
