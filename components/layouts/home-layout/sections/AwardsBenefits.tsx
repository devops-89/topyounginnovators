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
        py: {
          xs: "80px",
          lg: "120px",
        },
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
                  fontSize: { xs: "16px", sm: "18px", md: "22px" },
                  lineHeight: { xs: 1.5, md: "30px" },
                  letterSpacing: "-0.02em",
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
                  sx={{
                    width: "100%",
                    maxWidth: "348px",
                    mx: "auto",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: "100px", md: "120px", lg: "140px" },
                      height: { xs: "100px", md: "120px", lg: "140px" },
                      position: "relative",
                      mb: { xs: "16px", md: "24px" },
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
                    sx={{
                      fontFamily: poppins.style.fontFamily,
                      fontWeight: 600,
                      fontSize: { xs: "22px", md: "26px", lg: "30px" },
                      color: "#0A0A0A",
                      mb: "18px",
                    }}
                  >
                    {award.index}
                  </Typography>

                  {award.labelTop && (
                    <Typography
                      sx={{
                        fontFamily: polySans.style.fontFamily,
                        fontWeight: 400,
                        fontSize: { xs: "16px", md: "18px", lg: "20px" },
                        lineHeight: 1.2,
                        letterSpacing: "0%",
                        color: "#5C5C5C",
                        textAlign: "center",
                        mb: "6px",
                      }}
                    >
                      {award.labelTop}
                    </Typography>
                  )}
                                    <Typography
                    sx={{
                      fontFamily: polySans.style.fontFamily,
                      fontWeight: 400,
                      fontSize: { xs: "20px", md: "22px", lg: "25px" },
                      lineHeight: 1.2,
                      letterSpacing: "0%",
                      textTransform: "uppercase",
                      color: "#0A0A0A",
                      textAlign: "center",
                      mb: "10px",
                    }}
                  >
                    {award.labelMain}
                  </Typography>

                  {award.labelBottom && (
                    <Typography
                      sx={{
                        fontFamily: polySans.style.fontFamily,
                        fontWeight: 400,
                        fontSize: { xs: "16px", md: "18px", lg: "20px" },
                        lineHeight: 1.3,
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