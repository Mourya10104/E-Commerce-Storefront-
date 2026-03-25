import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Settings, Bell, Lock, Eye, Palette, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/Button";

import { authOptions } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/auth/signin");
  }

  const settingSections = [
    {
      title: "Appearance",
      description: "Customize how the store looks on your device.",
      icon: Palette,
      options: [
        { name: "Theme Preference", value: "System", type: "text" },
        { name: "Reduce Motion", value: "Off", type: "toggle" }
      ]
    },
    {
      title: "Notifications",
      description: "Manage your email and push notification settings.",
      icon: Bell,
      options: [
        { name: "Order Updates", value: "Enabled", type: "toggle" },
        { name: "Promotions", value: "Disabled", type: "toggle" }
      ]
    },
    {
      title: "Privacy & Security",
      description: "Manage your password and security settings.",
      icon: Lock,
      options: [
        { name: "Two-Factor Auth", value: "Disabled", type: "toggle" },
        { name: "Last Password Change", value: "3 months ago", type: "text" }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-primary dark:text-white mb-4 logo tracking-tight">
          Account Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          Manage your preferences and security settings.
        </p>
      </div>

      <div className="space-y-6">
        {settingSections.map((section) => (
          <div 
            key={section.title}
            className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 md:p-10 border border-stone-100 dark:border-gray-800 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-50 dark:bg-gray-800 rounded-2xl">
                  <section.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-primary dark:text-white mb-1">{section.title}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{section.description}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full px-6 border-stone-200 dark:border-gray-700">
                Edit Section
              </Button>
            </div>

            <div className="space-y-4">
              {section.options.map((option) => (
                <div 
                  key={option.name}
                  className="flex items-center justify-between p-5 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-transparent hover:border-accent/10 transition-all"
                >
                  <span className="text-xs font-black text-primary dark:text-gray-300 uppercase tracking-widest">
                    {option.name}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-500 dark:text-gray-400 italic">
                      {option.value}
                    </span>
                    {option.type === "toggle" && (
                       <div className={`h-5 w-10 rounded-full ${option.value === "Enabled" ? "bg-accent" : "bg-stone-200 dark:bg-gray-700"} relative`}>
                          <div className={`absolute top-1 h-3 w-3 rounded-full bg-white transition-all ${option.value === "Enabled" ? "right-1" : "left-1"}`} />
                       </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-red-50 dark:bg-red-950/20 rounded-[2.5rem] border border-red-100 dark:border-red-900/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-black text-red-600 dark:text-red-400 mb-1">Danger Zone</h3>
          <p className="text-sm text-red-500/80 font-medium">Permanently delete your account and all your data.</p>
        </div>
        <Button variant="outline" className="bg-white dark:bg-transparent border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-all rounded-full px-8">
          Delete Account
        </Button>
      </div>
    </div>
  );
}
