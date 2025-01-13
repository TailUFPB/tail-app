import React from "react";
import Image from "next/image";
import HeaderLink from "@/components/comp/HeaderLink";
import { Button } from "@/components/ui/button";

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
          <a href=".">
            <div>
              <h1 className="ml-2 sm:ml-4 sm:mb-2 lg:mb-0 text-bold text-primary">
                <Image
                  src="/tail.png"
                  alt="Logo"
                  width={60}
                  height={60}
                />
              </h1>
            </div>
          </a>
          <div className="flex items-center self-center max-[500px]:hidden">
            <div className="flex gap-2 mr-4">
              <HeaderLink href="/">Home</HeaderLink>

              <HeaderLink href="/about">About</HeaderLink>

              <HeaderLink href="/projects">Projects</HeaderLink>

              <HeaderLink href="/team">Team</HeaderLink>
            </div>
          </div>
          <div className="hidden sm:block">
            <Button
              variant="outline"
              className="text-xs rounded text-primary border-primary hover:bg-primary-hover hover:text-secondary"
            >
              Contato
            </Button>
          </div>
        </header>
      </div>
    </div>
  );
};

export default Header;
