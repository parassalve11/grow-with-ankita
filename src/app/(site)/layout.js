import { connection } from "next/server";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";
import SmoothScroll from "@/components/site/SmoothScroll";
import Social from "@/components/site/Social";
import TelegramButton from "@/components/site/TelegramButton";
import { getChapters, getPublicLinks } from "@/lib/db";

export default async function SiteLayout({ children }) {
  await connection(); // read the latest admin changes on every visit
  const links = getPublicLinks();
  return (
    <>
      <SmoothScroll />
      <Navbar links={links} now={Date.now()} />
      <main>{children}</main>
      <Footer links={links} chapters={getChapters()} />
      <TelegramButton href={links.telegramChat}><Social name="telegram" className="h-14 w-14 rounded-full" /></TelegramButton>
      <div className="mobile-cta"><a className="btn btn-main" href={links.bytefx} target="_blank" rel="noopener noreferrer">Open ByteFX account</a></div>
    </>
  );
}
