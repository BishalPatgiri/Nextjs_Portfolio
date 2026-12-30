import "./globals.css";
import { Instrument_Sans } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Header from "../components/header/page";
import ScrollProgress from "../components/ScrollProgress";
import { Providers } from "./providers";

// The stylesheet is imported above, so icons never flash at full size.
config.autoAddCss = false;

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Bishal Patgiri | Full Stack Developer Portfolio",
  description:
    "Bishal Patgiri is a senior software engineer building production AI features and the full stack underneath them.",
  icons: { icon: "/images/BrandLogoDark.jpg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <ScrollProgress />
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
