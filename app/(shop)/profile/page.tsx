import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { User, Mail, Shield, Calendar, ShoppingBag, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";

import { authOptions } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/auth/signin");
  }

  const user = session.user;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-primary dark:text-white mb-4 logo tracking-tight">
          My Profile
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          Manage your account information and view your activity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Basic Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-stone-100 dark:border-gray-800 shadow-sm text-center">
            <div className="relative h-32 w-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-accent/20 p-1">
              {user.image ? (
                <Image 
                  src={user.image} 
                  alt={user.name || "User"} 
                  fill 
                  className="object-cover rounded-full"
                />
              ) : (
                <div className="h-full w-full bg-stone-100 dark:bg-gray-800 flex items-center justify-center rounded-full">
                  <User className="h-12 w-12 text-gray-400" />
                </div>
              )}
            </div>
            <h2 className="text-xl font-black text-primary dark:text-white mb-1">
              {user.name}
            </h2>
            <p className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 py-1 px-3 rounded-full inline-block">
              {(user as any).role || "Member"}
            </p>
          </div>

          <div className="bg-stone-50 dark:bg-gray-900/50 rounded-[2rem] p-6 border border-stone-100 dark:border-gray-800">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Quick Links</h3>
            <div className="space-y-4">
              <Link href="/order/history" className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-accent transition-colors group">
                <ShoppingBag className="h-4 w-4 group-hover:scale-110 transition-transform" />
                Order History
              </Link>
              <Link href="/wishlist" className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-accent transition-colors group">
                <Heart className="h-4 w-4 group-hover:scale-110 transition-transform" />
                Saved Items
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Info & Stats */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-10 border border-stone-100 dark:border-gray-800 shadow-sm">
            <h3 className="text-lg font-black text-primary dark:text-white mb-8 flex items-center gap-3">
              <div className="p-2 bg-stone-50 dark:bg-gray-800 rounded-xl">
                <Shield className="h-5 w-5 text-accent" />
              </div>
              Account Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</p>
                <div className="flex items-center gap-3 py-3 px-4 bg-stone-50 dark:bg-gray-800/50 rounded-2xl text-sm font-bold text-primary dark:text-white border border-transparent hover:border-accent/10 transition-colors">
                  <User className="h-4 w-4 text-gray-400" />
                  {user.name}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</p>
                <div className="flex items-center gap-3 py-3 px-4 bg-stone-50 dark:bg-gray-800/50 rounded-2xl text-sm font-bold text-primary dark:text-white border border-transparent hover:border-accent/10 transition-colors">
                  <Mail className="h-4 w-4 text-gray-400" />
                  {user.email}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Member Since</p>
                <div className="flex items-center gap-3 py-3 px-4 bg-stone-50 dark:bg-gray-800/50 rounded-2xl text-sm font-bold text-primary dark:text-white border border-transparent hover:border-accent/10 transition-colors">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  March 2024
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-stone-100 dark:border-gray-800 flex justify-end">
              <Button variant="outline" className="rounded-full px-8 border-stone-200 dark:border-gray-700 hover:border-accent hover:text-accent transition-all">
                Edit Information
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
