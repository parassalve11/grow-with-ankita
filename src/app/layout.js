import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Grow With Ankita | Learn gold trading in Marathi",
  description: "Live gold trading sessions and a basic to advance trading course with Ankita Nagane, in simple Marathi.",
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
