"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Colors, CONSTANTS } from "@/utils/enum";
import { poppins, polySans } from "@/utils/fonts";

const HomeHeroSection = () => {
  return (
    <Box
      sx={{
        pt: "40px",
        pb: { xs: "20px", md: "24px" },
        bgcolor: Colors.WHITE,
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",

        // soft radial glow top-center
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-180px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(214,14,52,0.045) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        },

        "@keyframes shimmer": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "@keyframes glowPulse": {
          "0%": {
            boxShadow:
              "0 0 30px rgba(214,14,52,0.20), 0 0 60px rgba(214,14,52,0.08)",
          },
          "50%": {
            boxShadow:
              "0 0 60px rgba(214,14,52,0.40), 0 0 120px rgba(214,14,52,0.15)",
          },
          "100%": {
            boxShadow:
              "0 0 30px rgba(214,14,52,0.20), 0 0 60px rgba(214,14,52,0.08)",
          },
        },
        "@keyframes ticker": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "@keyframes fadeUp": {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      }}
    >
      {/* ── Huge decorative "2026" watermark — absolute, top-right ── */}
      <Typography
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: "10px", md: "0px" },
          right: { xs: "-20px", md: "-40px" },
          fontFamily: `${polySans.style.fontFamily}, sans-serif`,
          fontWeight: 900,
          fontSize: { xs: "140px", md: "220px" },
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: {
            xs: "1.5px rgba(214,14,52,0.07)",
            md: "2px rgba(214,14,52,0.06)",
          },
          letterSpacing: "-0.06em",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        2026
      </Typography>

      <Container
        maxWidth={false}
        sx={{
          maxWidth: CONSTANTS.MAX_WIDTH,
          mx: "auto",
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          pb: "24px",
        }}
      >
        {/* ══════════════ TWO-COLUMN HERO ══════════════ */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems="flex-start"
          justifyContent="space-between"
          spacing={{ xs: 4, md: 0 }}
          sx={{ mb: { xs: "20px", md: "24px" } }}
        >
          {/* ─── LEFT ─── */}
          <Box sx={{ flex: "0 0 auto", maxWidth: { xs: "100%", md: "56%" } }}>
            {/* Heading */}
            <Box>
              {/* Winner of row with star icon */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.2}
                sx={{ mb: "12px" }}
              >
                <Image
                  src="/images/hero-section/star.png"
                  alt="Star"
                  width={22}
                  height={22}
                />
                <Typography
                  sx={{
                    fontFamily: `Georgia, "Times New Roman", serif`,
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: { xs: "16px", md: "19px" },
                    color: "#D60E34",
                    letterSpacing: "0.02em",
                  }}
                >
                  Winner of
                </Typography>
              </Stack>

              {/* TOP YOUNG (Line 1) */}
              <Typography
                component="h1"
                sx={{
                  fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                  fontWeight: 900,
                  fontSize: { xs: "36px", sm: "48px", md: "56px" },
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#0A0A0A",
                  display: "block",
                }}
              >
                TOP YOUNG
              </Typography>

              {/* INNOVATORS (Line 2, indented after 'O' of 'TOP') */}
              <Box
                sx={{
                  display: "block",
                  position: "relative",
                  pl: { xs: "24px", sm: "44px", md: "56px" },
                  mt: "4px",
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                    fontWeight: 900,
                    fontSize: { xs: "36px", sm: "48px", md: "56px" },
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    color: "#D60E34",
                    display: "inline-block",
                  }}
                >
                  INNOVATORS
                </Typography>
                {/* sliding shimmer underline starting from 'N' */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: "-6px",
                    left: { xs: "32px", sm: "56px", md: "72px" }, // Shifted right to start under 'N'
                    width: { xs: "225px", sm: "298px", md: "344px" }, // Extended past 'S'
                    height: "3.5px",
                    borderRadius: "2px",
                    background:
                      "linear-gradient(90deg, transparent, #D60E34, #E22B4D, #D60E34, transparent)",
                    backgroundSize: "200% auto",
                    animation: "shimmer 5.5s linear infinite",
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* ─── RIGHT ─── */}
          <Box
            sx={{
              flex: "0 0 auto",
              maxWidth: { xs: "100%", md: "38%" },
              pl: { md: "48px" },
              pt: { xs: "0px", md: "48px" },
            }}
          >
            {/* Chip */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                px: "10px",
                py: "4px",
                mb: "16px",
                borderRadius: "999px",
                bgcolor: "#FFF1F3",
                border: "1px solid rgba(214,14,52,0.20)",
                animation: "fadeUp 0.5s ease forwards",
              }}
            >
              <EmojiEventsIcon sx={{ fontSize: "14px", color: "#D60E34" }} />
              <Typography
                sx={{
                  fontFamily: poppins.style.fontFamily,
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "#D60E34",
                  letterSpacing: "0.10em",
                  textTransform: "uppercase",
                }}
              >
                Innovation Camp 2026
              </Typography>
            </Box>

            {/* Description */}
            <Typography
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontSize: { xs: "14px", md: "15px" },
                lineHeight: "28px",
                color: "#6B7280",
                fontWeight: 400,
                mb: { xs: "12px", md: "16px" },
              }}
            >
              Enrollment For The FREE Innovation Camp 2025 Is Closed. Stay Tuned
              For Updates On The Innovation Camp 2026.
            </Typography>

            {/* Buttons moved here */}
            <Stack direction="row" spacing={2}>
              <Button
                component={Link}
                href="#"
                variant="contained"
                endIcon={<ArrowUpRight size={15} />}
                sx={{
                  height: "44px",
                  px: "24px",
                  borderRadius: "999px",
                  background:
                    "linear-gradient(135deg, #D60E34 0%, #FF2D55 100%)",
                  color: "#fff",
                  textTransform: "none",
                  fontFamily: poppins.style.fontFamily,
                  fontWeight: 600,
                  fontSize: "13px",
                  boxShadow: "0 4px 20px rgba(214,14,52,0.28)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "#B80C2C",
                    boxShadow: "0 6px 28px rgba(214,14,52,0.45)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                See Event Recap
              </Button>
              <Button
                component={Link}
                href="#contact"
                variant="outlined"
                endIcon={<Play size={12} fill="#D60E34" />}
                sx={{
                  height: "44px",
                  px: "24px",
                  borderRadius: "999px",
                  border: "1.5px solid rgba(214,14,52,0.25)",
                  color: "#D60E34",
                  textTransform: "none",
                  fontFamily: poppins.style.fontFamily,
                  fontWeight: 500,
                  fontSize: "13px",
                  bgcolor: "transparent",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    border: "1.5px solid #D60E34",
                    bgcolor: "rgba(214,14,52,0.05)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Learn More
              </Button>
            </Stack>
          </Box>
        </Stack>

        {/* ══════════════ VIDEO ══════════════ */}
        <Box
          sx={{
            position: "relative",
            flex: 1,
            minHeight: { xs: "420px", md: "540px" },
            mt: { xs: "32px", md: "20px" },
          }}
        >
          <Box
            sx={{
              borderRadius: "24px",
              p: "3px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              background:
                "linear-gradient(135deg, rgba(214,14,52,0.6) 0%, rgba(255,77,109,0.3) 50%, rgba(214,14,52,0.6) 100%)",
              animation: "glowPulse 3s ease-in-out infinite",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: { xs: "420px", md: "540px" },
                borderRadius: "22px",
                overflow: "hidden",
                bgcolor: "#000",
              }}
            >
              <iframe
                src="https://www.youtube.com/embed/7CPNbHLObAQ?start=19&controls=1&rel=0&modestbranding=1&enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=7CPNbHLObAQ"
                title="Introduction - Top Young Innovators"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </Box>
          </Box>

          {/* Dot grid accent */}
          <Box
            sx={{
              position: "absolute",
              top: "-24px",
              right: "-16px",
              display: "grid",
              gridTemplateColumns: "repeat(5, 8px)",
              gap: "8px",
              opacity: 0.15,
              zIndex: 0,
            }}
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <Box
                key={i}
                sx={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  bgcolor: "#D60E34",
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HomeHeroSection;
