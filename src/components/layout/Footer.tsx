import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return <footer className="tail-footer"><Link href="/" aria-label="TAIL home"><Image src="/tail-logoname.png" alt="TAIL" width={112} height={80} style={{ height: "auto" }} /></Link><p>Technology & Artificial Intelligence League<br />Universidade Federal da Paraíba</p><div><Link href="/blog">HEAD by TAIL</Link><Link href="/admin">Admin sign-in</Link></div></footer>;
}
