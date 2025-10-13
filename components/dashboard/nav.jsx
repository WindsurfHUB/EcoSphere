"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, Lightbulb, Bot, Settings } from "lucide-react";

const navItems = [
  { href: "/", label: "หน้าหลัก", icon: Home },
  { href: "/ai-suggestions", label: "คู่มือปลูก", icon: Lightbulb },
  { href: "/sensors", label: "เซ็นเซอร์", icon: Bot },
  { href: "/farm-management", label: "จัดการพืช", icon: Settings },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-full grid grid-cols-2 sm:grid-cols-4 items-center gap-2">
      {navItems.map((item) => (
        <Button
          key={item.href}
          asChild
          variant={pathname === item.href ? "default" : "outline"}
          className="flex-1 justify-center text-xs sm:text-sm"
          size="sm"
        >
          <Link href={item.href} className="flex items-center gap-2">
            <item.icon className="h-4 w-4" />
            <span className="truncate">{item.label}</span>
          </Link>
        </Button>
      ))}
    </nav>
  );
}
