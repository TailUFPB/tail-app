"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderOpen, Users, BookOpen, UserPlus } from "lucide-react";
const links = [{ href: "/", label: "Home", icon: Home }, { href: "/projects", label: "Projects", icon: FolderOpen }, { href: "/team", label: "Team", icon: Users }, { href: "/blog", label: "HEAD", icon: BookOpen }, { href: "/selection", label: "Apply", icon: UserPlus }];
export default function MobileMenu() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <nav className="tail-mobile-menu" aria-label="Mobile navigation">{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={href === "/selection" ? "tail-mobile-apply" : undefined} aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}><Icon size={19} /><span>{label}</span></Link>)}</nav>;
}
