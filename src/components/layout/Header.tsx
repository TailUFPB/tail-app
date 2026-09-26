"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import HeaderLink from "@/components/comp/HeaderLink";
import MainContainer from "@/components/comp/MainContainer";
import ToggleLang from "@/components/struct/ToggleLang";
import { useT } from "@/providers/LanguageProvider";

const Header = () => {
  const t = useT();

  return (
    <div className="w-full bg-background">
      <MainContainer>
        <header
          className="header flex shrink-0 flex-wrap items-center justify-between py-3 lg:py-4"
        >
          <Link href="/">
            <div className="flex flex-row gap-0 w-full justify-center items-center text-white/80 hover:text-primary transition-all duration-300">
              <Image
                src="/tail.png"
                alt="Logo"
                width={60}
                height={60}
                className="h-10 w-auto transition-all duration-300 hover:scale-90"
              />
              <span className="ml-0 text-medium">
                <span className="text-2xl font-bold ml-0">TAIL</span>
              </span>
            </div>
          </Link>
          <div className="flex items-center self-center max-[500px]:hidden">
            <div className="flex gap-2">
              <HeaderLink href="/">{t.nav.home}</HeaderLink>

              <HeaderLink href="/projects">{t.nav.projects}</HeaderLink>

              <HeaderLink href="/team">{t.nav.team}</HeaderLink>

              <HeaderLink href="/blog">HEAD <span className="head-nav-dot" /></HeaderLink>

              <Link
                href="/selection"
                className="ml-2 inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-[#06202b] transition-[transform,background-color] duration-150 hover:bg-[#4fd3fe] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {t.nav.apply}
              </Link>
            </div>
          </div>
          <ToggleLang />
        </header>
      </MainContainer>
    </div>
  );
};

export default Header;
