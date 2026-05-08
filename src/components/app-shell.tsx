"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, ClipboardCheck, LayoutDashboard, Menu, Users, X } from "lucide-react";
import { useState } from "react";

import { MembersProvider } from "@/context/members-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { href: "/members", label: "Members", icon: Users },
  { href: "/birthdays", label: "Birthdays", icon: Calendar },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen flex-col border-r border-slate-200 bg-white p-3 transition-all duration-300 md:flex",
          isCollapsed ? "w-[88px]" : "w-64",
        )}
      >
        <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2">
          <span className={cn("text-sm font-semibold text-slate-800", isCollapsed && "hidden")}>Church Portal</span>
          <Button variant="ghost" size="icon" onClick={() => setIsCollapsed((prev) => !prev)}>
            {isCollapsed ? <Menu className="size-4" /> : <X className="size-4" />}
          </Button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className={cn(isCollapsed && "hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <p className="text-sm font-semibold text-slate-800">Church Portal</p>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm",
                    isActive ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </header>
        <MembersProvider>{children}</MembersProvider>
      </div>
    </div>
  );
}
