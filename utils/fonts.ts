import { Poppins, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm",
  display: "swap",
});

export const polySans = localFont({
  src: [
    {
      path: "../public/fonts/polysans/polysanstrial-neutral.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/polysans/polysanstrial-median.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/polysans/polysanstrial-bulky.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-polysans",
  display: "swap",
});
