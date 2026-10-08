"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderOpen, Users, BookOpen, GraduationCap } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";
export default function MobileMenu() {
  const pathname = usePathname();
  const t = useT();
  const links = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/projects", label: t.nav.projects, icon: FolderOpen },
    { href: "/notebooks", label: t.nav.notebooks, icon: GraduationCap },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/blog", label: "HEAD", icon: BookOpen },
  ];
  if (pathname.startsWith("/admin")) return null;
  return (
    <nav className="tail-mobile-menu" aria-label="Mobile navigation">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={
            pathname === href ||
            (href !== "/" && pathname.startsWith(`${href}/`))
              ? "page"
              : undefined
          }
        >
          <Icon size={19} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
