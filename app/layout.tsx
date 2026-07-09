import type { Metadata } from "next";
import { poppins, ibmPlexSans, polySans } from "@/utils/fonts";
import "./globals.css";
import Navbar from "@/components/widgets/navbar";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

export const metadata: Metadata = {
  title: "America's Top Young Innovators",
  description: "Next generation of innovators",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${ibmPlexSans.variable} ${polySans.variable}`}>
      <body style={{ margin: 0, padding: 0, fontFamily: ibmPlexSans.style.fontFamily }}>
        <AppRouterCacheProvider>
          <Navbar/>
          
          <main style={{ paddingTop: "100px" }}>
            {children}
          </main>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
