"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import Image from "next/image";

import SparkleLabel from "@/components/widgets/common/SparkleLabel";
import {
  polySans,
  poppins,
} from "@/utils/fonts";
import { Colors } from "@/utils/enum";
import { WEBSITE_DATA } from "@/utils/website";
import ScrollReveal from "@/components/widgets/common/ScrollReveal";

const AwardsBenefitsSection = () => {
  const { awards } = WEBSITE_DATA.challenge;

  const benefits = [
    {
      title: "Mentorship",
      desc: "Get mentored by industry experts and NASA scientists.",
    },
    {
      title: "Skill Development",
      desc: "Learn critical thinking, logical analysis and problem solving.",
    },
    {
      title: "Global Exposure",
      desc: "Present your innovation globally and gain recognition.",
    },
    {
      title: "Networking",
      desc: "Build lifelong connections with innovators worldwide.",
    },
  ];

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
          maxWidth: "1160px",
          mx: "auto",
          px: 0,
        }}
      >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: "72px",
            }}
          >
            <SparkleLabel
              text={awards.sparkle}
              color="#1C4282"
              type="blue-star"
            />

            <ScrollReveal>
              <Typography
                component="h2"
                sx={{
                  mt: "24px",
                  fontFamily: polySans.style.fontFamily,
                  fontWeight: 400,
                  fontSize: { xs: "28px", sm: "32px", md: "40px" },
                  lineHeight: { xs: 1.2, md: "57px" },
                  letterSpacing: "-0.03em",
                  color: "#111",
                  textAlign: "center",
                  justifyContent: "center",
                }}
              >
                {awards.title}
              </Typography>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Typography
                sx={{
                  mt: { xs: "16px", md: "24px" },
                  width: "100%",
                  maxWidth: "932px",
                  fontFamily: poppins.style.fontFamily,
                  fontWeight: 400,
                  fontSize: "15px",
                  lineHeight: "26px",
                  letterSpacing: "-0.01em",
                  color: "#666666",
                  textAlign: "center",
                }}
              >
                {awards.description}
              </Typography>
            </ScrollReveal>
          </Box>

          <ScrollReveal delay={0.4}>
            <Grid
              container
              columnSpacing={4}
              rowSpacing={6}
            >
                        {awards.items.map((award, index) => (
              <Grid
                key={index}
                size={{ xs: 12, sm: 6, lg: 3 }}
              >
                <Box
                  className="award-card"
                  sx={{
                    width: "100%",
                    maxWidth: "348px",
                    mx: "auto",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative",
                    p: { xs: "20px 16px", md: "24px 20px" }, // reduced padding
                    borderRadius: "24px",
                    background: "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)", // premium base gradient
                    border: "1px solid rgba(28, 66, 130, 0.12)", // subtle blue-theme outline
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.02)",
                    transition: "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
                    height: "100%",
                    overflow: "hidden",
                    zIndex: 1,

                    "&:hover": {
                      transform: "translateY(-6px)",
                      background: "linear-gradient(180deg, #FFFFFF 0%, #F5F8FC 100%)", // soft blue tint on hover
                      borderColor: "rgba(28, 66, 130, 0.35)", // prominent blue border on hover
                      boxShadow: "0 16px 36px rgba(28, 66, 130, 0.08)", // glow drop-shadow on hover
                      
                      // Rotate/scale icon wrapper on hover
                      "& .icon-wrapper": {
                        transform: "scale(1.05) rotate(3deg)",
                      },

                      // Highlight title on hover
                      "& .award-title": {
                        color: "#1C4282", // blue brand color highlight
                      }
                    }
                  }}
                >
                  {/* Pill Badge */}
                  <Typography
                    sx={{
                      fontFamily: poppins.style.fontFamily,
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#1C4282",
                      bgcolor: "rgba(28, 66, 130, 0.05)",
                      border: "1px solid rgba(28, 66, 130, 0.12)",
                      px: "14px",
                      py: "5px",
                      borderRadius: "999px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      mb: "16px", // reduced margin bottom
                    }}
                  >
                    Award {award.index}
                  </Typography>

                  {/* Icon Wrapper */}
                  <Box
                    className="icon-wrapper"
                    sx={{
                      width: { xs: "70px", md: "80px" }, // reduced size
                      height: { xs: "70px", md: "80px" }, // reduced size
                      position: "relative",
                      mb: "16px", // reduced margin bottom
                      transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
                    }}
                  >
                    <Image
                      src={`/images/home/${index + 1}.png`}
                      alt={award.labelMain}
                      fill
                      style={{
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <Typography
                    className="award-title"
                    sx={{
                      fontFamily: polySans.style.fontFamily,
                      fontWeight: 700,
                      fontSize: { xs: "18px", md: "20px" },
                      lineHeight: 1.2,
                      letterSpacing: "0%",
                      textTransform: "uppercase",
                      color: "#0A0A0A",
                      textAlign: "center",
                      mb: "12px", // margin bottom to space from details below
                      transition: "color 0.3s ease",
                    }}
                  >
                    {award.labelMain}
                  </Typography>

                  {award.labelTop && (
                    <Typography
                      sx={{
                        fontFamily: polySans.style.fontFamily,
                        fontWeight: 400,
                        fontSize: "15px",
                        lineHeight: 1.25, // tighter line-height
                        letterSpacing: "0%",
                        color: "#5C5C5C",
                        textAlign: "center",
                        mb: award.labelBottom ? "2px" : 0, // reduced spacing between labels
                      }}
                    >
                      {award.labelTop}
                    </Typography>
                  )}

                  {award.labelBottom && (
                    <Typography
                      sx={{
                        fontFamily: polySans.style.fontFamily,
                        fontWeight: 400,
                        fontSize: "15px",
                        lineHeight: 1.25, // tighter line-height
                        letterSpacing: "0%",
                        color: "#5C5C5C",
                        textAlign: "center",
                      }}
                    >
                      {award.labelBottom}
                    </Typography>
                  )}
                </Box>
              </Grid>
            ))}
            </Grid>
          </ScrollReveal>
      </Container>
    </Box>
  );
};

export default AwardsBenefitsSection;