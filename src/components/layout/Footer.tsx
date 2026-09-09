import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="flex justify-center items-center h-60 bg-custom-gradient">
      <Link
        href="/"
        aria-label="TAIL — página inicial"
        className="block py-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        <Image
          src="/tail-logoname.png"
          alt=""
          width={132}
          height={132}
          className="hover:scale-95 transition-all duration-200"
        />
      </Link>
    </footer>
  );
};

export default Footer;
