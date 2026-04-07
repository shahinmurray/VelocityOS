"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: "/introduction" | "/assessment" | "/skills";
  label: "Introduction" | "Assessment" | "Skills Tree";
  isActive: (pathname: string) => boolean;
};

const items: NavItem[] = [
  {
    href: "/introduction",
    label: "Introduction",
    isActive: (pathname) => pathname === "/introduction"
  },
  {
    href: "/assessment",
    label: "Assessment",
    isActive: (pathname) => pathname === "/assessment" || pathname === "/assessment/results"
  },
  {
    href: "/skills",
    label: "Skills Tree",
    isActive: (pathname) => pathname === "/skills" || pathname === "/skill-tree"
  }
];

export function NavShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-8 flex flex-wrap items-end gap-4 border-b border-accent-soft bg-surface px-2 pt-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-block border-b-2 px-2 pb-2 text-sm duration-150 ${
              item.isActive(pathname)
                ? "border-accent text-text-primary"
                : "border-transparent text-text-secondary hover:text-text-primary"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
