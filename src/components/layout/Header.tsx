import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import HeaderLink from "@/components/comp/HeaderLink";
import { Button } from "@/components/ui/button";

const INSTAGRAM_URL = "https://www.instagram.com/tailufpb/";

const Header = () => {
  return (
    <div className="w-full bg-background">
      <div
        className="container mx-auto mt-0 px-2 pt-0 pb-0 items-center self-center rounded-none w-auto
        lg:max-w-[1080px] lg:rounded lg:px-0 lg:py-3"
      >
        <header
          className="header flex py-4 shrink-0 items-center justify-between flex-wrap
        lg:px-2 lg:h-16 lg:py-2"
        >
          <Link
            href="/"
            aria-label="TAIL — página inicial"
            className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <div className="flex flex-row gap-0 w-full justify-center items-center text-white/80 hover:text-primary transition-all duration-200">
              <Image
                src="/tail.png"
                alt=""
                width={60}
                height={60}
                className="hover:scale-90 transition-all duration-200"
              />
              <span className="ml-0 text-2xl font-bold">TAIL</span>
            </div>
          </Link>
          <nav
            aria-label="Navegação principal"
            className="flex items-center self-center max-[500px]:hidden"
          >
            <div className="flex gap-2 mr-4">
              <HeaderLink href="/">Home</HeaderLink>

              <HeaderLink href="/about">About</HeaderLink>

              <HeaderLink href="/projects">Projects</HeaderLink>

              <HeaderLink href="/team">Team</HeaderLink>
            </div>
          </nav>
          <div className="hidden sm:block">
            <Button
              variant="outline"
              className="text-xs rounded text-primary border-primary hover:bg-primary-hover hover:text-secondary"
              asChild
            >
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={14} className="mr-1.5" aria-hidden="true" />
                Instagram
              </a>
            </Button>
          </div>
        </header>
      </div>
    </div>
  );
};

export default Header;
