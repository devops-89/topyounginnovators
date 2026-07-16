import type { Metadata } from "next";
import { poppins, ibmPlexSans, polySans } from "@/utils/fonts";
import "./globals.css";
import Navbar from "@/components/widgets/navbar";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { Box } from "@mui/material";
import { CONSTANTS } from "@/utils/enum";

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
    <html lang="en" className={`${poppins.variable} ${ibmPlexSans.variable} ${polySans.variable}`} suppressHydrationWarning>
      <body style={{ margin: 0, padding: 0, fontFamily: ibmPlexSans.style.fontFamily }}>
        <AppRouterCacheProvider>
          <Navbar/>
          
          <Box component="main" sx={{ pt: { xs: "60px", lg: `${CONSTANTS.NAV_HEIGHT}px` } }}>
            {children}
          </Box>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
