"use client";

import { useOrdersStore } from "@/store/orders";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { Package, Calendar, ChevronRight, ArrowLeft, Loader2, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Price } from "@/components/shop/Price";

export default function OrderHistoryPage() {
  const { orders } = useOrdersStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-20 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto space-y-8">
          <div className="p-8 bg-stone-100 dark:bg-gray-900 rounded-[3rem] inline-block">
            <ShoppingBag className="h-20 w-20 text-stone-300 dark:text-gray-800" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white mb-4 logo tracking-tight">
              No Orders Yet
            </h1>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Looks like you haven't placed any orders yet. Start shopping our premium collection today!
            </p>
            <Link href="/products">
              <Button size="lg" className="rounded-full px-12">
                START SHOPPING
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-accent mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Store
          </Link>
          <h1 className="text-5xl md:text-6xl font-black text-primary dark:text-white logo tracking-tight">
            Order History.
          </h1>
        </div>
      </div>

      <div className="space-y-8">
        {orders.map((order) => (
          <div key={order.id} className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-stone-100 dark:border-gray-800 hover:shadow-xl transition-all duration-500 group">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-gray-50 dark:border-gray-800 pb-8">
              <div className="flex flex-wrap gap-10">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order Number</p>
                  <p className="text-sm font-black text-primary dark:text-accent font-mono uppercase">{order.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date Placed</p>
                  <p className="text-sm font-bold text-gray-700 dark:text-gray-300 leading-none">
                    {new Date(order.date).toLocaleDateString("en-US", { 
                      month: "long", 
                      day: "numeric", 
                      year: "numeric" 
                    })}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</p>
                  <Price amount={order.total} className="text-xl font-black text-primary dark:text-white" />
                </div>
              </div>
              <div>
                <span className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm",
                  order.status === "delivered" 
                    ? "bg-green-50 text-green-600 border-green-100 dark:bg-green-950/20 dark:border-green-900" 
                    : "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900"
                )}>
                  {order.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {order.items.slice(0, 3).map((item, idx) => (
                <div key={`${order.id}-${idx}`} className="flex items-center gap-4 p-4 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-transparent hover:border-accent/10 transition-colors">
                  <div className="relative h-16 w-16 bg-white dark:bg-gray-800 rounded-xl overflow-hidden p-2 flex-shrink-0 border border-stone-100 dark:border-gray-700">
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-primary dark:text-gray-200 truncate">{item.product.title}</p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
              {order.items.length > 3 && (
                <div className="flex items-center justify-center p-4 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-stone-200 dark:border-gray-700">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-[0.1em]">+{order.items.length - 3} more items</span>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <Button variant="outline" className="gap-2 px-8 group/btn">
                View Details
                <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
