"use client";

import { cn } from "@/lib/utils";
import type { SessionUser } from "@/lib/auth/session";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  ScrollText,
  ShoppingBag,
  Tags,
  Users,
  Landmark,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const groups: { label: string; items: { href: string; label: string; icon: LucideIcon }[] }[] = [
  {
    label: "Commerce",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
    ],
  },
  {
    label: "CRM",
    items: [
      { href: "/admin/customers", label: "Customers", icon: Users },
      { href: "/admin/leads", label: "Leads", icon: ClipboardList },
    ],
  },
  {
    label: "Catalogue",
    items: [
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: Tags },
      { href: "/admin/brands", label: "Brands", icon: Landmark },
    ],
  },
  {
    label: "System",
    items: [{ href: "/admin/audit", label: "Audit log", icon: ScrollText }],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "S";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AdminShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    return () => {
      html.classList.remove("overflow-hidden");
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    toast.success("Signed out");
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-foreground/45 lg:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "flex h-full w-[260px] shrink-0 flex-col bg-[#143328] text-primary-foreground",
          "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:shadow-2xl max-lg:transition-transform max-lg:duration-200",
          open ? "max-lg:translate-x-0" : "max-lg:-translate-x-full",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/[0.07] px-5">
          <Link href="/admin" className="min-w-0" onClick={() => setOpen(false)}>
            <span className="block font-display text-[22px] leading-none tracking-tight">
              Slekco
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground/45">
              Operations
            </span>
          </Link>
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-md text-primary-foreground/60 hover:bg-white/10 hover:text-primary-foreground lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 [scrollbar-width:thin]">
          {groups.map((group) => (
            <div key={group.label} className="mb-5 last:mb-0">
              <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/35">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] leading-none transition-colors",
                          active
                            ? "bg-background font-medium text-foreground"
                            : "font-normal text-primary-foreground/70 hover:bg-white/[0.06] hover:text-primary-foreground",
                        )}
                      >
                        <item.icon
                          strokeWidth={1.75}
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-primary" : "text-primary-foreground/45",
                          )}
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/[0.07] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[10px] font-semibold tracking-wide">
              {initials(user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-medium leading-tight">{user.name}</p>
              <p className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-primary-foreground/40">
                {user.role}
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-primary-foreground/45 hover:bg-white/10 hover:text-primary-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4 lg:hidden">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-md hover:bg-foreground/5"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-lg leading-none">Slekco</span>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]">
          <div className="px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
