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
          <div className="flex items-center self-center max-[700px]:hidden">
            <div className="flex gap-2">
              <HeaderLink href="/">{t.nav.home}</HeaderLink>

              <HeaderLink href="/projects">{t.nav.projects}</HeaderLink>

              <HeaderLink href="/notebooks">{t.nav.notebooks}</HeaderLink>

              <HeaderLink href="/team">{t.nav.team}</HeaderLink>

              <HeaderLink href="/blog">HEAD <span className="head-nav-dot" /></HeaderLink>
            </div>
          </div>
          <ToggleLang />
        </header>
      </MainContainer>
    </div>
  );
};

export default Header;
