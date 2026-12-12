"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const ConditionalNavbar = () => {
  const pathname = usePathname();

  // Dashboard routes
  const dashboardRoutes = [
    "/dashboard",
    "/dashboard/my-groups",
    "/dashboard/groups",
    "/dashboard/add-group",
    "/dashboard/manage-groups",
    "/dashboard/group-requests",
  ];

  // Check current route
  const isDashboardRoute = dashboardRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // Hide Navbar on dashboard routes
  if (isDashboardRoute) {
    return null;
  }

  return <Navbar />;
};

export default ConditionalNavbar;