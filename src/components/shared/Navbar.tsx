"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  User,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "Groups", href: "/groups" },
  { name: "How it works", href: "/#how-it-works" },
];

const authLinks = [
  { name: "My Groups", href: "/my-groups" },
  { name: "Manage Groups", href: "/manage-groups" },
  { name: "Add Group", href: "/add-group" },
];

export default function Navbar() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Get the current user's session
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  // Sign out handler
  const handleSignOut = async () => {
    setSigningOut(true);

    try {
      await authClient.signOut();

      setProfileOpen(false);
      setIsOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <header className="relative w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-[1216px] items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-md">
            <GraduationCap size={22} />
          </div>

          <span className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
            Study<span className="text-violet-600">Circle</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-violet-600"
            >
              {link.name}
            </Link>
          ))}
          {!isPending &&
            user &&
            authLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                {link.name}
              </Link>
            ))}
        </div>

        {/* Desktop Authentication / Profile */}
        <div className="relative hidden items-center gap-5 sm:flex">
          {!isPending && !user && (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-violet-600"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-violet-700 hover:to-purple-700"
              >
                Sign Up
                <ArrowRight size={16} />
              </Link>
            </>
          )}

          {!isPending && user && (
            <div className="relative">
              {/* Profile Button */}
              <button
                type="button"
                onClick={() => setProfileOpen((previous) => !previous)}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-gray-100"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="size-9 rounded-full border border-gray-200 object-cover"
                  />
                ) : (
                  <div className="flex size-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}

                <span className="max-w-28 truncate text-sm font-semibold text-gray-800">
                  {user.name}
                </span>

                <ChevronDown
                  size={16}
                  className={`text-gray-500 transition-transform ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                  {/* User Information */}
                  <div className="border-b border-gray-100 px-3 py-3">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {user.email}
                    </p>

                    <p className="mt-2 inline-block rounded-md bg-violet-50 px-2 py-1 text-xs font-medium capitalize text-violet-700">
                      {user.role || "Student"}
                    </p>
                  </div>

                  {/* Dropdown Links */}
                  <div className="space-y-1 py-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-violet-50 hover:text-violet-700"
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-violet-50 hover:text-violet-700"
                    >
                      <User size={17} />
                      My Profile
                    </Link>
                  </div>

                  {/* Sign Out */}
                  <div className="border-t border-gray-100 pt-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      <LogOut size={17} />
                      {signingOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 sm:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full z-50 border-b border-gray-200 bg-white px-4 py-4 shadow-lg sm:hidden"
        >
          <div className="flex flex-col gap-1">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                {link.name}
              </Link>
            ))}

            {!isPending &&
              user &&
              authLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  {link.name}
                </Link>
              ))}

            <div className="my-2 border-t border-gray-100" />

            {/* Signed Out Mobile UI */}
            {!isPending && !user && (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-violet-50 hover:text-violet-600"
                >
                  Log in
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Sign Up
                  <ArrowRight size={16} />
                </Link>
              </>
            )}

            {/* Signed In Mobile UI */}
            {!isPending && user && (
              <>
                <div className="flex items-center gap-3 rounded-xl bg-violet-50 p-3">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name}
                      className="size-11 rounded-full border border-gray-200 object-cover"
                    />
                  ) : (
                    <div className="flex size-11 items-center justify-center rounded-full bg-violet-200 font-bold text-violet-700">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-600"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-600"
                >
                  <User size={17} />
                  My Profile
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <LogOut size={17} />
                  {signingOut ? "Signing out..." : "Sign Out"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
