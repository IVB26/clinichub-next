"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { id: "home", label: "Home", icon: "🏠", href: "/" },
    { id: "protocols", label: "Protocols", icon: "📋", href: "/protocols" },
    { id: "policies", label: "Policies", icon: "📄", href: "/policies" },
    { id: "boarding", label: "Boarding", icon: "🏨", href: "/boarding" },
    { id: "daily-ops", label: "Daily Operations", icon: "⚡", href: "/daily-ops" },
    { id: "daily-banking", label: "Daily Banking", icon: "💰", href: "/daily-banking" },
    { id: "communications", label: "Communications", icon: "💬", href: "/communications" },
    { id: "client-area", label: "Client Area", icon: "👥", href: "/client-area" },
  ];

  return (
    <aside className="w-60 bg-white shadow-lg overflow-y-auto">
      <div className="p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => router.push(item.href)}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${
              pathname === item.href
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
