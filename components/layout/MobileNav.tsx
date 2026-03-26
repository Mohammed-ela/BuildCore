"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  CheckSquare,
  CalendarDays,
  BarChart2,
} from "lucide-react";

const navItems = [
  { label: "Accueil", href: "/tableau-de-bord", icon: LayoutDashboard },
  { label: "Coach", href: "/coach", icon: MessageSquare },
  { label: "Habitudes", href: "/habitudes", icon: CheckSquare },
  { label: "Planning", href: "/planificateur", icon: CalendarDays },
  { label: "Progrès", href: "/progres", icon: BarChart2 },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex border-t"
      style={{ background: "#131313", borderColor: "#4a4455" }}
    >
      {navItems.map(({ label, href, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors"
            style={{ color: active ? "#d2bbff" : "#958da1" }}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
