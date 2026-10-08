"use client";

import Link from "next/link";
import MainContainer from "@/components/comp/MainContainer";
import { useT } from "@/providers/LanguageProvider";

export const OFFICIAL_CONTACT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/tailufpb/",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tailufpb",
    external: true,
  },
  {
    label: "tail.ufpb@gmail.com",
    href: "mailto:tail.ufpb@gmail.com",
    external: false,
  },
];

const COLUMN_LABEL =
  "mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral";
const COLUMN_LINK =
  "text-[13px] text-[#a2a5a7] transition-colors hover:text-primary";

const Footer = () => {
  const t = useT();

  const siteLinks = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/team", label: t.nav.team },
    { href: "/notebooks", label: t.nav.notebooks },
    { href: "/blog", label: "HEAD" },
  ];

  return (
    <footer className="mt-[104px] w-full border-t border-[#232323] bg-bg">
      <MainContainer className="flex flex-wrap items-start justify-between gap-8 pb-11 pt-10">
        <div className="min-w-0 max-w-[340px]">
          <p className="text-[13px] font-semibold text-[#eeeeea]">
            {t.footer.brand}
          </p>
          <p className="mt-2 text-[12.5px] leading-[1.7] text-neutral">
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-14">
          <div>
            <p className={COLUMN_LABEL}>{t.footer.site}</p>
            <div className="grid gap-[9px]">
              {siteLinks.map((link) => (
                <Link key={link.href} href={link.href} className={COLUMN_LINK}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className={COLUMN_LABEL}>{t.footer.contact}</p>
            <div className="grid gap-[9px]">
              {OFFICIAL_CONTACT_LINKS.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={COLUMN_LINK}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </MainContainer>

      <MainContainer className="pb-8">
        <p className="text-[11.5px] text-[#5a5a5a]">
          © {new Date().getFullYear()} TAIL. {t.footer.rights}
        </p>
      </MainContainer>
    </footer>
  );
};

export default Footer;
