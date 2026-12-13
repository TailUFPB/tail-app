"use client";
import Image from "next/image";
import Link from "next/link";
import HeaderLink from "@/components/comp/HeaderLink";
import MainContainer from "@/components/comp/MainContainer";
import ToggleLang from "@/components/struct/ToggleLang";
import { useT } from "@/providers/LanguageProvider";
import { navigation } from "./navigation";

export default function Header() {
  const t = useT();
  return (
    <header>
      <MainContainer className="flex flex-wrap items-center justify-between gap-2 py-3 lg:py-4">
        <Link
          href="/"
          className="type-h3 inline-flex items-center gap-1 transition-colors hover:text-primary"
        >
          <Image
            src="/tail.png"
            alt={t.common.altLogo}
            width={60}
            height={60}
            className="h-10 w-auto"
          />
          TAIL
        </Link>
        <nav className="hidden gap-1 sm:flex">
          {navigation(t).map(({ href, label }) => (
            <HeaderLink key={href} href={href}>
              {label}
              {href === "/blog" && (
                <span className="size-1.5 rounded-full bg-primary" />
              )}
            </HeaderLink>
          ))}
        </nav>
        <ToggleLang />
      </MainContainer>
    </header>
  );
}
