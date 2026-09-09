import React from "react";
import HeaderLink from "@/components/comp/HeaderLink";
import { Home, Info, FolderGit2, Users } from "lucide-react";

const ITEMS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About", Icon: Info },
  { href: "/projects", label: "Projects", Icon: FolderGit2 },
  { href: "/team", label: "Team", Icon: Users },
];

const MobileMenu = () => {
  return (
    <nav
      aria-label="Navegação principal (mobile)"
      className="container mx-auto mt-0 pt-2 border-none items-center self-center rounded-none w-full
    min-[500px]:hidden
    fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a] shadow-md
    "
    >
      <ul className="flex pt-1 pb-3 shrink-0 items-stretch">
        {ITEMS.map(({ href, label, Icon }) => (
          <li key={href} className="flex-1">
            <HeaderLink
              href={href}
              label={label}
              className="w-full flex-col gap-1 h-auto py-2"
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </HeaderLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileMenu;
