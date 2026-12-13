"use client";
import { usePathname } from "next/navigation";
import { useT } from "@/providers/LanguageProvider";
import HeaderLink from "@/components/comp/HeaderLink";
import { navigation } from "./navigation";

export default function MobileMenu() {
  const pathname = usePathname();
  const t = useT();
  if (pathname.startsWith("/admin")) return null;
  return (
    <nav
      aria-label={t.common.mobileNav}
      className="fixed inset-x-0 bottom-0 z-40 flex gap-1 border-t bg-surface/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden"
    >
      {navigation(t).map(({ href, label, icon: Icon }) => (
        <HeaderLink key={href} href={href} mobile>
          <Icon size={20} aria-hidden />
          {label}
        </HeaderLink>
      ))}
    </nav>
  );
}
