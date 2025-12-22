import Image from "next/image";

const Footer = () => {
  return (
    <footer className="flex justify-center items-center h-60 bg-custom-gradient">
      <a
        href=""
        className="text-center block text-neutral-600 text-sm py-4"
      >
        <Image
          src="/tail-logoname.png"
          alt="Tailwind CSS Logo"
          width={132}
          height={132}
          className="hover:scale-95 transition-all duration-300"
        />
      </a>
    </footer>
  );
};

export default Footer;
