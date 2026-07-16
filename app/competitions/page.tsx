"use client";

import { Box, Container, Grid, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import Footer from "@/components/widgets/Footer";
import Navbar from "@/components/widgets/navbar";
import { Colors, CONSTANTS } from "@/utils/enum";
import { ibmPlexSans, poppins } from "@/utils/fonts";
import { WEBSITE_DATA } from "@/utils/website";

export default function CompetitionsPage() {
  const { competitions } = WEBSITE_DATA.about;

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Box sx={{ flex: 1, pt: { xs: "20px", lg: "40px" }, pb: { xs: 8, md: 12 }, backgroundColor: Colors.WHITE }}>
        <Container maxWidth={false} sx={{ maxWidth: CONSTANTS.MAX_WIDTH, px: { xs: 2, sm: 3, md: 4 } }}>
          <Box sx={{ mb: 2 }}>
            <Image
              src="/images/hero-section/star.png"
              alt="Star"
              width={24}
              height={24}
            />
          </Box>
          <Typography
            component="h1"
            sx={{
              fontFamily: poppins.style.fontFamily,
              fontWeight: 700,
              fontSize: { xs: 32, md: 48 },
              color: Colors.BLACK,
              textAlign: "left",
              mb: 2,
            }}
          >
            Explore Global Competitions
          </Typography>
          
          <Typography
            sx={{
              fontFamily: ibmPlexSans.style.fontFamily,
              fontWeight: 400,
              fontSize: { xs: 16, md: 18 },
              color: Colors.TEXT_MUTED,
              textAlign: "left",
              maxWidth: "800px",
              mb: 6,
              lineHeight: 1.6,
            }}
          >
            {competitions.description}
          </Typography>

          <Grid container spacing={{ xs: 3, md: 4 }} justifyContent="center">
            {competitions.items.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  component={item.href ? Link : "div"}
                  href={item.href || ""}
                  sx={{
                    display: "block",
                    textDecoration: "none",
                    position: "relative",
                    width: "100%",
                    height: { xs: 260, md: 320 },
                    borderRadius: 3,
                    overflow: "hidden",
                    backgroundColor: item.logo ? "#fff" : "transparent",
                    "&:hover .bg-image": {
                      transform: "scale(1.05)",
                    },
                    "&:hover .logo-container": {
                      transform: "translate(-50%, -50%) scale(1.08)",
                      filter: "drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.35))",
                    },
                    "&:hover .hover-overlay": {
                      opacity: 0.4,
                    },
                  }}
                >
                  <Image
                    className="bg-image"
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ 
                      objectFit: "cover", 
                      transition: "transform 0.4s ease",
                      opacity: item.logo ? 0.5 : 1,
                    }}
                  />

                  {item.logo ? (
                    <>
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          backgroundColor: "rgba(255, 255, 255, 0.3)",
                        }}
                      />
                      <Box
                        className="hover-overlay"
                        sx={{
                          position: "absolute",
                          inset: 0,
                          backgroundColor: "rgba(0, 0, 0, 0.5)",
                          opacity: 0,
                          transition: "opacity 0.4s ease",
                        }}
                      />
                    </>
                  ) : (
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)",
                      }}
                    />
                  )}

                  {item.logo ? (
                    <Box
                      className="logo-container"
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "85%",
                        height: { xs: "95px", md: "120px" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.4s ease",
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                        }}
                      >
                        <Image
                          src={item.logo}
                          alt={item.title}
                          fill
                          style={{ objectFit: "contain" }}
                        />
                      </Box>
                    </Box>
                  ) : (
                    <Typography
                      sx={{
                        position: "absolute",
                        bottom: { xs: 16, md: 24 },
                        left: { xs: 16, md: 24 },
                        right: { xs: 16, md: 24 },
                        fontFamily: poppins.style.fontFamily,
                        fontWeight: 600,
                        fontSize: { xs: 18, md: 22 },
                        color: Colors.WHITE,
                        lineHeight: 1.4,
                      }}
                    >
                      {item.title}
                    </Typography>
                  )}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
