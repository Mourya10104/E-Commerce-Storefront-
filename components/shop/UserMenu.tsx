"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { User, LogOut, History, Settings, LogIn, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export function UserMenu() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (status === "unauthenticated") {
    return (
      <Link 
        href="/auth/signin" 
        className="flex items-center gap-2 p-2 hover:bg-stone-100 dark:hover:bg-gray-800 rounded-full transition-colors group"
      >
        <div className="p-1.5 bg-stone-100 dark:bg-gray-800 rounded-full group-hover:bg-accent transition-colors">
          <User className="h-5 w-5 text-gray-500 group-hover:text-primary dark:text-gray-400" />
        </div>
        <span className="text-xs font-black tracking-widest text-gray-400 group-hover:text-primary dark:group-hover:text-white transition-colors uppercase mr-2 hidden lg:block">
          Sign In
        </span>
      </Link>
    );
  }

  if (status === "loading") {
    return (
      <div className="h-10 w-10 rounded-full bg-stone-100 dark:bg-gray-800 animate-pulse" />
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 pl-3 bg-stone-100 dark:bg-gray-800 rounded-full hover:bg-stone-200 dark:hover:bg-gray-700 transition-all border border-stone-200 dark:border-gray-700 group"
      >
        <span className="text-[10px] font-black text-primary dark:text-white uppercase tracking-widest hidden md:block group-hover:text-accent transition-colors">
          {session?.user?.name?.split(" ")[0]}
        </span>
        <div className="relative h-8 w-8 rounded-full overflow-hidden border-2 border-white dark:border-gray-950 shadow-sm">
          {session?.user?.image ? (
            <Image 
              src={session.user.image} 
              alt={session.user.name || "User"} 
              fill 
              className="object-cover"
            />
          ) : (
            <div className="h-full w-full bg-accent flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
          )}
        </div>
        <ChevronDown className={cn("h-3 w-3 text-gray-400 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-4 w-64 bg-white dark:bg-gray-900 rounded-[2rem] shadow-2xl shadow-primary/10 border border-stone-100 dark:border-gray-800 py-6 overflow-hidden z-[110] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-6 pb-6 mb-6 border-b border-stone-50 dark:border-gray-800">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Signed in as</p>
            <p className="text-sm font-black text-primary dark:text-white truncate logo">{session?.user?.email}</p>
          </div>
          
          <div className="px-3 space-y-1">
            {[
              { name: "My Profile", icon: User, href: "/profile" },
              { name: "Order History", icon: History, href: "/order/history" },
              { name: "Account Settings", icon: Settings, href: "/settings" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-stone-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-all group/item"
                onClick={() => setIsOpen(false)}
              >
                <div className="p-2 bg-stone-50 dark:bg-gray-800 rounded-xl group-hover/item:bg-accent/10 transition-colors">
                  <item.icon className="h-4 w-4 text-gray-400 group-hover/item:text-accent transition-colors" />
                </div>
                <span className="text-xs font-bold tracking-tight">{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="px-3 pt-4 mt-4 border-t border-stone-50 dark:border-gray-800">
            <button
              onClick={() => signOut()}
              className="flex items-center gap-4 w-full px-4 py-3 rounded-2xl hover:bg-red-50 dark:hover:bg-red-950/20 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-all group/item"
            >
              <div className="p-2 bg-stone-50 dark:bg-gray-800 rounded-xl group-hover/item:bg-red-500/10 transition-colors">
                <LogOut className="h-4 w-4 text-gray-400 group-hover/item:text-red-500" />
              </div>
              <span className="text-xs font-bold tracking-tight">Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
