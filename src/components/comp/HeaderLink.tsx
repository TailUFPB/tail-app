"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HeaderLink({
  children,
  href,
  mobile = false,
}: {
  children: React.ReactNode;
  href: string;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const active =
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-control items-center justify-center gap-1 rounded-md text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground",
        mobile
          ? "type-caption flex-1 flex-col aria-[current=page]:text-primary"
          : "type-label px-3 aria-[current=page]:bg-surface-hover aria-[current=page]:text-foreground",
      )}
    >
      {children}
    </Link>
  );
}
