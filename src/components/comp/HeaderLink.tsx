"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

interface IHeaderLink {
  children: React.ReactNode;
  href: string;
}

const mountStyle = (pathname: string, path: string) => {
  const baseStyles =
    "group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus:outline-none";

  const dataStyles =
    "data-[active]:bg-neutral-100/50 data-[state=open]:bg-gray-100/50 dark:data-[active]:bg-neutral-800/50 dark:data-[state=open]:bg-neutral-800/50";

  const hoverStyles =
    "hover:bg-bg-hover hover:text-gray dark:hover:bg-neutral dark:hover:text-gray-50";

  const focusStyles =
    "focus:bg-bg-active focus:text-content dark:focus:bg-neutral-800 dark:text-content";

  const activeStyle =
    (pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)))
      ? "bg-bg-active text-content"
      : "bg-transparent text-neutral";

  return `${baseStyles} ${dataStyles} ${hoverStyles} ${focusStyles} ${activeStyle}`;
};

const HeaderLink: React.FC<IHeaderLink> = ({ children, href }) => {
  const pathname = usePathname();

  return (
    <Link
      className={mountStyle(pathname, href)}
      href={href}
      aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}
    >
      {children}
    </Link>
  );
};

export default HeaderLink;
