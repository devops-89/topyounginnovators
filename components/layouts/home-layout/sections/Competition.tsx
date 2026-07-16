"use client";

import { Box, Button, Container, Grid, Typography } from "@mui/material";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import SparkleLabel from "@/components/widgets/common/SparkleLabel";
import { Colors, CONSTANTS } from "@/utils/enum";
import { ibmPlexSans, poppins } from "@/utils/fonts";
import { WEBSITE_DATA } from "@/utils/website";
import ScrollReveal from "@/components/widgets/common/ScrollReveal";

const { competitions } = WEBSITE_DATA.about;

const AboutCompetitionsSection = () => {
  return (
    <Box
      sx={{
        backgroundColor: Colors.WHITE,
        py: { xs: "40px", md: "60px" },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: CONSTANTS.MAX_WIDTH,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            mb: 2,
            display: "flex",
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          <SparkleLabel text={competitions.sparkle} />
        </Box>

        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <ScrollReveal>
              <Typography
                component="h2"
                sx={{
                  fontFamily: poppins.style.fontFamily,
                  fontWeight: 700,
                  fontSize: { xs: 24, sm: 28, md: 32 },
                  color: Colors.BLACK,
                  mb: 2,
                  lineHeight: { xs: 1.3, md: 1.2 },
                  textAlign: { xs: "center", md: "left" },
                  justifyContent: { xs: "center", md: "flex-start" },
                }}
              >
                {competitions.title}
              </Typography>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Typography
                sx={{
                  fontFamily: ibmPlexSans.style.fontFamily,
                  fontSize: "15px",
                  color: Colors.TEXT_MUTED,
                  lineHeight: "26px",
                  mb: { xs: 3, md: 4 },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {competitions.description}
              </Typography>

              {/* Parent Wrapper: Centered < 768px, Left-aligned >= 768px */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  "@media (min-width: 768px)": {
                    justifyContent: "flex-start",
                  }
                }}
              >
                <Button
                  component={Link}
                  href="/competitions"
                  variant="outlined"
                  endIcon={<ArrowUpRight size={18} />}
                  sx={{
                    borderRadius: "50px",
                    px: { xs: 2.5, md: 3 },
                    borderColor: Colors.SECONDARY,
                    color: Colors.SECONDARY,
                    backgroundColor: "rgba(214,14,52,0.08)",
                    textTransform: "none",
                    fontFamily: poppins.style.fontFamily,
                    fontWeight: 600,
                    
                    // Responsive Sizing overrides
                    width: "fit-content",
                    height: 40,
                    fontSize: "14px",
                    "@media (min-width: 768px)": {
                      width: "auto",
                      height: 48,
                      fontSize: "16px",
                    },

                    "&:hover": {
                      borderColor: Colors.SECONDARY,
                      backgroundColor: "rgba(214,14,52,0.12)",
                    },
                  }}
                >
                  {competitions.buttonText}
                </Button>
              </Box>
            </ScrollReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <ScrollReveal delay={0.4}>
              <Grid container spacing={{ xs: 3, md: 4 }}>
              {competitions.items.slice(0, 2).map((item) => (
                <Grid key={item.title} size={{ xs: 12, sm: 6, md: 6 }}>
                  <Box
                    component={item.href ? Link : "div"}
                    href={item.href || ""}
                    sx={{
                      display: "block",
                      textDecoration: "none",
                      position: "relative",
                      width: "100%",
                      height: { xs: 220, sm: 240, md: 260 },
                      borderRadius: 3,
                      overflow: "hidden",
                      backgroundColor: item.logo ? "#fff" : "transparent",
                      "&:hover .logo-container": {
                        transform: "translate(-50%, -50%) scale(1.08)",
                        filter: "drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.35))",
                      },
                      "&:hover .bg-image": {
                        transform: "scale(1.04)",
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
                        opacity: item.logo ? 0.5 : 1,
                        transition: "transform 0.5s ease",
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
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)",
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
                          height: { xs: "85px", md: "95px" },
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
                          bottom: { xs: 16, md: 20 },
                          left: { xs: 16, md: 20 },
                          right: { xs: 16, md: 20 },
                          fontFamily: poppins.style.fontFamily,
                          fontWeight: 600,
                          fontSize: { xs: 15, md: 16 },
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
            </ScrollReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutCompetitionsSection;