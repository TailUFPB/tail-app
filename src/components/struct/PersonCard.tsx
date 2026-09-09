import Image from "next/image";

export type Person = {
  name: string;
  link: string;
  picture: string;
};

/* Retrato circular + nome, usado em todas as grades da página de time. */
export default function PersonCard({ name, link, picture }: Person) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 flex-col gap-3"
    >
      <span className="relative aspect-square w-full overflow-hidden rounded-full bg-[#1c1e1f]">
        <Image
          src={picture}
          alt={name}
          fill
          sizes="(max-width: 768px) 33vw, 170px"
          className="object-cover object-center grayscale-[0.45] transition duration-300 ease-out group-hover:grayscale-0"
        />
      </span>
      <span className="text-[13px] font-medium leading-[1.35] text-[var(--head-text)] transition-colors group-hover:text-[var(--head-cyan)]">
        {name}
      </span>
    </a>
  );
}
