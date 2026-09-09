import Link from "next/link";
import SocialLinks, {
  OFFICIAL_CONTACT_LINKS,
} from "@/components/layout/SocialLinks";

const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "HEAD" },
  { href: "/admin", label: "Admin sign-in" },
];

const Footer = () => {
  return (
    <footer className="w-full overflow-hidden bg-fg pt-20 pb-16 sm:pb-0">
      <div className="mx-auto max-w-[1080px] px-4">
        <div className="flex flex-wrap justify-between gap-10 lg:flex-nowrap lg:gap-24">
          <div className="max-w-xs">
            <p className="text-lg font-bold leading-snug">
              Technology, Artificial Intelligence and Learning
              <span className="text-primary">.</span>
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              Research group at UFPB, João Pessoa.
            </p>

            <SocialLinks className="mt-6 justify-start" />
          </div>

          <div className="flex gap-16">
            <div>
              <h2 className="mb-4 text-sm font-semibold">Site</h2>
              <ul className="space-y-2.5">
                {SITE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-sm font-semibold">Contact</h2>
              <ul className="space-y-2.5">
                {OFFICIAL_CONTACT_LINKS.map(({ label, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-sm text-neutral-400 transition-colors duration-300 hover:text-primary"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-12 text-xs text-neutral-600">
          © {new Date().getFullYear()} TAIL. All rights reserved.
        </p>

        {/* wordmark */}
        <svg
          aria-hidden
          viewBox="0 0 1000 335"
          className="mt-10 block w-full select-none"
        >
          <text
            x="0"
            y="335"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="460"
            className="fill-white/[0.09] font-bold"
          >
            TAIL
          </text>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
