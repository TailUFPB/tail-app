"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderOpen, Users, BookOpen, Info } from "lucide-react";
const links = [{ href: "/", label: "Home", icon: Home }, { href: "/about", label: "About", icon: Info }, { href: "/projects", label: "Projects", icon: FolderOpen }, { href: "/team", label: "Team", icon: Users }, { href: "/blog", label: "HEAD", icon: BookOpen }];
export default function MobileMenu() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <nav className="tail-mobile-menu" aria-label="Mobile navigation">{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}><Icon size={19} /><span>{label}</span></Link>)}</nav>;
}
