"use client";

import { Box, Container, Typography } from "@mui/material";
import Image from "next/image";

import { ASSETS } from "@/utils/assets";
import { Colors } from "@/utils/enum";
import { poppins, polySans } from "@/utils/fonts";
import ScrollReveal from "@/components/widgets/common/ScrollReveal";

const IdeaWhatSection = () => {
  return (
    <Box
      sx={{
        backgroundColor: Colors.WHITE,
        py: {
          xs: 8,
          lg: "100px",
        },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1160px",
          mx: "auto",
          px: {
            xs: 2,
            lg: 0,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
            alignItems: "center",
            justifyContent: "space-between",
            gap: {
              xs: 6,
              lg: "82px",
            },
          }}
        >
          {/* LEFT IMAGE */}

          <ScrollReveal>
            <Box
              sx={{
                width: {
                  xs: "100%",
                  lg: "518px",
                },
                maxWidth: "100%",
                height: {
                  xs: "320px",
                  sm: "400px",
                  md: "480px",
                  lg: "572px",
                },
                position: "relative",
                overflow: "hidden",
                flexShrink: 0,

                borderTopLeftRadius: "40px",
                borderTopRightRadius: "120px",
                borderBottomRightRadius: "40px",
                borderBottomLeftRadius: "40px",
              }}
            >
              <Image
                // Replace this with the students image used in Figma
                src={ASSETS.IMAGES.ABOUT_BOOKS}
                alt="Students"
                fill
                priority
                style={{
                  objectFit: "cover",
                }}
              />
            </Box>
          </ScrollReveal>

          {/* RIGHT CONTENT */}

          <ScrollReveal delay={0.2}>
            <Box
              sx={{
                width: {
                  xs: "100%",
                  lg: "560px",
                },
                maxWidth: "100%",

                height: {
                  xs: "auto",
                  lg: "572px",
                },

                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: { xs: "center", lg: "flex-end" },
              }}
            >
              <Typography
                component="h2"
                sx={{
                  width: "100%",
                  maxWidth: "457px",

                  fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                  fontWeight: 400,
                  fontSize: {
                    xs: "30px",
                    md: "34px",
                    lg: "40px",
                  },
                  lineHeight: {
                    xs: "42px",
                    md: "52px",
                    lg: "62px",
                  },
                  letterSpacing: "-0.03em",

                  color: "#000",

                  textAlign: { xs: "center", lg: "right" },
                  justifyContent: { xs: "center", lg: "flex-end" },

                  mb: "18px",
                }}
              >
                What are they doing now
              </Typography>

              <Typography
                sx={{
                  width: "100%",
                  maxWidth: "520px",

                  fontFamily: poppins.style.fontFamily,
                  fontWeight: 400,
                  fontSize: {
                    xs: "16px",
                    md: "18px",
                    lg: "22px",
                  },
                  lineHeight: {
                    xs: "30px",
                    md: "32px",
                    lg: "35px",
                  },
                  letterSpacing: "-0.02em",

                  color: "#666666",

                  textAlign: { xs: "center", lg: "right" },
                }}
              >
                You Will Develop Skills Like Critical Thinking, Logical Analysis, Reasoning, Different Types Of Brainstorming, Experiment Designing To Test A Hypothesis, And Writing A Problem Statement For Research. You Will Also Learn To Analyze Problems, Generate Ideas, And Evaluate Ideas To Find The Best One.
              </Typography>
            </Box>
          </ScrollReveal>
        </Box>
      </Container>
    </Box>
  );
};

export default IdeaWhatSection;