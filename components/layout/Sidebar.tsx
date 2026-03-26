"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  CheckSquare,
  CalendarDays,
  BarChart2,
  User,
  LogOut,
  Dumbbell,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Tableau de bord", href: "/tableau-de-bord", icon: LayoutDashboard },
  { label: "Coach IA", href: "/coach", icon: MessageSquare },
  { label: "Habitudes", href: "/habitudes", icon: CheckSquare },
  { label: "Planificateur", href: "/planificateur", icon: CalendarDays },
  { label: "Progrès", href: "/progres", icon: BarChart2 },
];

interface SidebarProps {
  userName?: string | null;
}

export default function Sidebar({ userName }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/connexion");
    router.refresh();
  }

  return (
    <aside
      className="hidden md:flex flex-col h-screen w-60 shrink-0 border-r"
      style={{ background: "#131313", borderColor: "#4a4455" }}
    >
      {/* Logo */}
      <div className="px-5 py-6 flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: "#7c3aed" }}
        >
          <Dumbbell size={14} color="#ede0ff" />
        </div>
        <span
          className="text-base font-bold tracking-tight"
          style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
        >
          BuildCore
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                active
                  ? "text-on-primary-container"
                  : "text-on-surface-variant hover:text-on-surface"
              )}
              style={
                active
                  ? { background: "#7c3aed22", color: "#d2bbff" }
                  : { color: "#ccc3d8" }
              }
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 flex flex-col gap-0.5 border-t pt-4" style={{ borderColor: "#4a4455" }}>
        <Link
          href="/profil"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
            pathname === "/profil" ? "" : ""
          )}
          style={
            pathname === "/profil"
              ? { background: "#7c3aed22", color: "#d2bbff" }
              : { color: "#ccc3d8" }
          }
        >
          <User size={17} />
          <span className="truncate">{userName ?? "Profil"}</span>
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors w-full text-left"
          style={{ color: "#958da1" }}
        >
          <LogOut size={17} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
