"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface IHeaderLink {
  children: React.ReactNode;
  href: string;
  label?: string;
  className?: string;
}

const mountStyle = (pathname: string, path: string) => {
  const baseStyles =
    "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

  const dataStyles =
    "data-[active]:bg-neutral-100/50 data-[state=open]:bg-gray-100/50 dark:data-[active]:bg-neutral-800/50 dark:data-[state=open]:bg-neutral-800/50";

  const hoverStyles =
    "hover:bg-bg-hover hover:text-gray dark:hover:bg-neutral dark:hover:text-gray-50";

  const focusStyles =
    "focus:bg-bg-active focus:text-content dark:focus:bg-neutral-800 dark:text-content";

  const activeStyle =
    pathname === path
      ? "bg-bg-active text-content"
      : "bg-transparent text-neutral-400";

  return `${baseStyles} ${dataStyles} ${hoverStyles} ${focusStyles} ${activeStyle}`;
};

const HeaderLink: React.FC<IHeaderLink> = ({
  children,
  href,
  label,
  className,
}) => {
  const pathname = usePathname();

  return (
    <Link
      className={cn(mountStyle(pathname, href), className)}
      href={href}
      aria-label={label}
      aria-current={pathname === href ? "page" : undefined}
    >
      {children}
    </Link>
  );
};

export default HeaderLink;
