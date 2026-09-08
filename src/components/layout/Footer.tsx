import Image from "next/image";
import SocialLinks from "@/components/layout/SocialLinks";

const Footer = () => {
  return (
    <footer className="flex h-60 flex-col items-center justify-center gap-4 bg-custom-gradient pb-16 sm:pb-0">
      <div className="text-center text-neutral-600 text-sm py-4">
        <Image
          src="/tail-logoname.png"
          alt="TAIL"
          width={132}
          height={132}
          className="hover:scale-95 transition-all duration-300"
        />
      </div>
      <SocialLinks />
    </footer>
  );
};

export default Footer;
