"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderOpen, Users, BookOpen, UserPlus } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";
export default function MobileMenu() {
  const pathname = usePathname();
  const t = useT();
  // "HEAD" is the publication's name and stays as it is in both languages.
  const links = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/projects", label: t.nav.projects, icon: FolderOpen },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/blog", label: "HEAD", icon: BookOpen },
    { href: "/selection", label: t.nav.apply, icon: UserPlus },
  ];
  if (pathname.startsWith("/admin")) return null;
  return <nav className="tail-mobile-menu" aria-label={t.common.mobileNav}>{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={href === "/selection" ? "tail-mobile-apply" : undefined} aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}><Icon size={19} /><span>{label}</span></Link>)}</nav>;
}
