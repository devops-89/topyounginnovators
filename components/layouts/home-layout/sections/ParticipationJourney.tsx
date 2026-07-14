"use client";

import React from "react";
import Image from "next/image";
import { Box, Container, Stack, Typography } from "@mui/material";
import { ClipboardCheck, Compass, Send, FileSearch, Trophy, Award, ArrowUpRight } from "lucide-react";

import { Colors, CONSTANTS } from "@/utils/enum";
import { poppins, polySans } from "@/utils/fonts";
import { WEBSITE_DATA } from "@/utils/website";
import SparkleLabel from "@/components/widgets/common/SparkleLabel";
import ScrollReveal from "@/components/widgets/common/ScrollReveal";
import { ASSETS } from "@/utils/assets";

const { participation } = WEBSITE_DATA.home;

// Map icons to the 6 steps
const stepIcons = [
  ClipboardCheck, // Step 01
  Compass,        // Step 02
  Send,           // Step 03
  FileSearch,     // Step 04
  Trophy,         // Step 05
  Award,          // Step 06
];

const ParticipationJourneySection = () => {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 14 },
        backgroundColor: "#FAFAFB",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Subtle Watermark Shapes */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: -50, md: -100 },
          top: "10%",
          width: { xs: 250, md: 600 },
          height: { xs: 150, md: 360 },
          opacity: 0.08,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <Image
          src="/images/icons/top-young-innovators.png"
          alt=""
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>

      <Box
        sx={{
          position: "absolute",
          right: -20,
          bottom: "5%",
          width: { xs: 100, md: 240 },
          height: { xs: 60, md: 160 },
          zIndex: 1,
          opacity: 0.12,
          pointerEvents: "none",
        }}
      >
        <Image
          src={ASSETS.IMAGES.ICON_DOTS}
          alt=""
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>

      <Container
        maxWidth={false}
        sx={{
          maxWidth: CONSTANTS.MAX_WIDTH,
          position: "relative",
          zIndex: 1,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* ─── HEADER INFO ─── */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 9 } }}>
          <ScrollReveal>
            <Box sx={{ display: "flex", justifyContent: "center", mb: 1.8 }}>
              <SparkleLabel
                text={participation.sparkle}
                fontSize={18}
                sparklePosition="both"
              />
            </Box>

            <Typography
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontWeight: 400,
                fontSize: { xs: "28px", sm: "36px", md: "44px" },
                color: Colors.BLACK,
                lineHeight: 1.15,
                mb: 2.5,
                mx: "auto",
                maxWidth: 800,
                letterSpacing: "-0.01em",
              }}
            >
              {participation.title}
            </Typography>

            <Typography
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontWeight: 400,
                fontSize: { xs: "15px", md: "16px" },
                color: Colors.TEXT_MUTED,
                lineHeight: 1.8,
                maxWidth: 840,
                mx: "auto",
                textAlign: "center",
                whiteSpace: "pre-wrap",
              }}
            >
              {participation.description}
            </Typography>
          </ScrollReveal>
        </Box>

        {/* ─── PREMIUM CARDS GRID ─── */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: "24px", md: "32px" },
          }}
        >
          {participation.steps.map((s, idx) => {
            const IconComponent = stepIcons[idx] || Award;
            const stepNumber = s.stepLabel.split("-")[1]?.trim() || `0${idx + 1}`;

             return (
              <ScrollReveal key={s.stepLabel} delay={idx * 0.08}>
                <Box
                  className="card-box"
                  sx={{
                    position: "relative",
                    p: { xs: "28px 24px", md: "38px 32px" },
                    borderRadius: "28px",
                    background: "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)", // premium base gradient
                    border: "1px solid rgba(214, 14, 52, 0.12)", // light red theme outline border
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.02)", // very subtle default shadow
                    transition: "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    zIndex: 1,

                    "&:hover": {
                      transform: "translateY(-8px)",
                      background: "linear-gradient(180deg, #FFFFFF 0%, #FFF5F6 100%)", // warm red tint on hover
                      borderColor: "rgba(214, 14, 52, 0.45)", // stronger brand red border on hover
                      boxShadow: "0 16px 36px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(214, 14, 52, 0.03)", // soft reduced shadow on hover
                      
                      // Change icon circle background and color
                      "& .icon-circle": {
                        bgcolor: "#D60E34",
                        color: "#FFF",
                        transform: "scale(1.05) rotate(360deg)",
                        boxShadow: "0 6px 20px rgba(214, 14, 52, 0.25)",
                      },

                      // Slide top right link icon in
                      "& .arrow-icon": {
                        transform: "translate(2px, -2px) scale(1.1)",
                        opacity: 1,
                        color: "#D60E34",
                      },

                      // Change tag color to solid red on hover
                      "& .step-tag": {
                        bgcolor: "#D60E34",
                        color: "#FFF",
                        borderColor: "#D60E34",
                      },

                      // Change title color to brand red on hover
                      "& .card-title": {
                        color: "#D60E34",
                      },

                      // Highlight watermark on hover
                      "& .step-watermark": {
                        color: "rgba(214, 14, 52, 0.09)",
                        transform: "scale(1.08)",
                      },

                      // Enable subtle background grid texture glow
                      "&::after": {
                        opacity: 1,
                      }
                    },

                    // Background micro pattern grid + color tint on hover
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(135deg, rgba(214,14,52,0.04) 0%, transparent 100%)", // slightly stronger glow
                      backgroundImage: "radial-gradient(circle, rgba(214,14,52,0.02) 1.5px, transparent 1.5px)",
                      backgroundSize: "24px 24px",
                      opacity: 0,
                      transition: "opacity 0.4s ease",
                      zIndex: -1,
                    }
                  }}
                >


                  {/* Huge background watermark step number */}
                   <Typography
                    className="step-watermark"
                    sx={{
                      position: "absolute",
                      bottom: "-25px",
                      right: "-10px",
                      fontSize: { xs: "120px", md: "140px" },
                      fontWeight: 900,
                      color: "rgba(214, 14, 52, 0.05)", // increased base opacity
                      fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                      lineHeight: 1,
                      userSelect: "none",
                      pointerEvents: "none",
                      zIndex: -1,
                      transition: "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)", // smooth scale and color shift
                    }}
                  >
                    {stepNumber}
                  </Typography>

                  {/* Top Badge & Icon Row */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: "24px" }}
                  >
                    {/* Step Tag */}
                    <Typography
                      className="step-tag"
                      sx={{
                        fontFamily: poppins.style.fontFamily,
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#D60E34",
                        bgcolor: "rgba(214, 14, 52, 0.05)",
                        border: "1px solid rgba(214, 14, 52, 0.12)",
                        px: "14px",
                        py: "5px",
                        borderRadius: "999px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {s.stepLabel}
                    </Typography>

                    {/* Step Icon Wrapper */}
                    <Box
                      className="icon-circle"
                      sx={{
                        width: "46px",
                        height: "46px",
                        borderRadius: "50%",
                        bgcolor: "rgba(214, 14, 52, 0.04)",
                        color: "#D60E34",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      <IconComponent size={20} strokeWidth={2.2} />
                    </Box>
                  </Stack>

                  {/* Title & Micro Interactive Arrow */}
                  <Stack direction="row" alignItems="flex-start" spacing={1} sx={{ mb: "12px" }}>
                    <Typography
                      className="card-title"
                      sx={{
                        fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                        fontWeight: 700,
                        transition: "color 0.3s ease",
                        fontSize: { xs: "18px", md: "22px" },
                        color: "#0A0A0A",
                        lineHeight: 1.3,
                        flexGrow: 1,
                      }}
                    >
                      {s.title}
                    </Typography>
                    
                    <Box
                      className="arrow-icon"
                      sx={{
                        color: "rgba(0,0,0,0.15)",
                        transition: "all 0.3s ease",
                        pt: "4px",
                      }}
                    >
                      <ArrowUpRight size={18} strokeWidth={2.5} />
                    </Box>
                  </Stack>

                  {/* Description */}
                  <Typography
                    sx={{
                      fontFamily: poppins.style.fontFamily,
                      fontWeight: 400,
                      fontSize: "13.5px",
                      lineHeight: "22px",
                      color: "#555F6D",
                      flexGrow: 1,
                    }}
                  >
                    {s.description}
                  </Typography>
                </Box>
              </ScrollReveal>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default ParticipationJourneySection;