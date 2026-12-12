"use client";

import React, { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  GraduationCap,
  Users,
  UsersRound,
  PlusCircle,
  FolderKanban,
  ClipboardList,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

// Component Props
interface DashboardLayoutProps {
  children: ReactNode;
}

// Navigation Item Type
interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  // Better Auth Session
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const role = typeof user?.role === "string" ? user.role.toLowerCase() : "";

  // Redirect user if not logged in
  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // Student Navigation
  const studentLinks: NavItem[] = [
    {
      name: "My Groups",
      href: "/dashboard/my-groups",
      icon: Users,
    },
    {
      name: "All Groups",
      href: "/dashboard/groups",
      icon: UsersRound,
    },
  ];

  // Teacher Extra Navigation
  const teacherLinks: NavItem[] = [
    {
      name: "Home",
      href: "/",
      icon: PlusCircle,
    },
    {
      name: "Add Group",
      href: "/dashboard/add-group",
      icon: PlusCircle,
    },
    {
      name: "Manage Groups",
      href: "/dashboard/manage-groups",
      icon: FolderKanban,
    },
  ];

  // Admin Extra Navigation
  const adminLinks: NavItem[] = [
    {
      name: "Group Requests",
      href: "/group-requests",
      icon: ClipboardList,
    },
  ];

  // Role Based Navigation
  let navItems: NavItem[] = [];

  if (role === "student") {
    navItems = studentLinks;
  } else if (role === "teacher") {
    navItems = [...studentLinks, ...teacherLinks];
  } else if (role === "admin") {
    navItems = [...studentLinks, ...teacherLinks, ...adminLinks];
  }

  // Logout
  const handleLogout = async (): Promise<void> => {
    setLoading(true);

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.replace("/login");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // Profile Initial
  const avatarText =
    user?.name?.charAt(0).toUpperCase() ||
    user?.email?.charAt(0).toUpperCase() ||
    "U";

  // Navigation Links
  const renderNavItems = (isMobile: boolean = false) => {
    return navItems.map((item) => {
      const Icon = item.icon;

      const isActive =
        pathname === item.href || pathname.startsWith(`${item.href}/`);

      return (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => {
            if (isMobile) setMobileOpen(false);
          }}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            isActive
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Icon className="h-5 w-5" />
          <span>{item.name}</span>
        </Link>
      );
    });
  };

  // Loading State
  if (isPending || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
          <p className="mt-4 text-sm text-slate-400">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* ================= DESKTOP SIDEBAR ================= */}

      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-slate-800 bg-slate-950 lg:flex">
        {/* Logo */}
        <div className="border-b border-slate-800 px-6 py-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>

            <div>
              <h1 className="text-xl font-bold text-white">
                Study<span className="text-indigo-400">Circle</span>
              </h1>
              <p className="text-xs text-slate-500">Dashboard Panel</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">{renderNavItems()}</nav>

          {navItems.length === 0 && (
            <p className="px-4 text-sm text-slate-400">
              No navigation available.
            </p>
          )}
        </div>

        {/* User Profile Bottom */}
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-900 p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
              {user.image && !imageError ? (
                <img
                  src={user.image}
                  alt={user.name || "User"}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                avatarText
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user.name || "User"}
              </p>

              <span className="text-xs capitalize text-indigo-400">
                {role || "User"}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={loading}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-400 transition hover:bg-rose-500/10 disabled:opacity-50"
          >
            <LogOut className="h-5 w-5" />
            {loading ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>

              <span className="text-lg font-bold text-slate-900">
                Study<span className="text-indigo-600">Circle</span>
              </span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileOpen && (
            <div className="mt-4 space-y-4 border-t border-slate-200 pt-4">
              <nav className="space-y-2">{renderNavItems(true)}</nav>

              {/* Mobile User Information */}
              <div className="flex items-center gap-3 rounded-xl bg-slate-100 p-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-indigo-600 text-sm font-bold text-white">
                  {user.image && !imageError ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    avatarText
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {user.name}
                  </p>
                  <p className="text-xs capitalize text-indigo-600">{role}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-5 w-5" />
                {loading ? "Logging out..." : "Logout"}
              </button>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="min-h-screen flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
