"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { ASSETS } from "@/utils/assets";
import { Colors } from "@/utils/enum";
import { poppins, polySans } from "@/utils/fonts";
import BlurText from "@/components/widgets/common/BlurText";
import SplitText from "@/components/widgets/common/SplitText";

const HomeHeroSection = () => {
  const images = [
    ASSETS.IMAGES.HERO1,
    ASSETS.IMAGES.HERO2,
    ASSETS.IMAGES.HERO3,
    ASSETS.IMAGES.HERO4,
  ];

  return (
    <Box
      sx={{
        pt: { xs: "80px", md: "120px" },
        pb: { xs: "60px", md: "100px" },
        bgcolor: Colors.WHITE,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1160px",
          mx: "auto",
          px: { xs: 2, sm: 3, md: 0 },
        }}
      >
        <Stack
          direction={{ xs: "column", lg: "row" }}
          justifyContent="space-between"
          alignItems="center"
          sx={{
            width: "100%",
            minHeight: "458px",
            gap: { xs: 8, lg: "43px" },
          }}
        >
          {/* ================= LEFT CONTENT ================= */}
          <Box
            sx={{
              width: { xs: "100%", lg: "508px" },
              flexShrink: 0,
            }}
          >
            {/* Star */}
            <Box sx={{ mb: "32px" }}>
              <Image
                src="/images/hero-section/star.png"
                alt="Star"
                width={24}
                height={24}
              />
            </Box>

            {/* Heading */}
            <BlurText
              text="Winner Of TOP YOUNG INNOVATORS"
              sx={{
                width: "100%",
                whiteSpace: "nowrap",
                fontFamily: `${polySans.style.fontFamily}, sans-serif`,
                fontWeight: 400,
                fontSize: {
                  xs: "32px",
                  md: "40px",
                },
                lineHeight: {
                  xs: "40px",
                  md: "48px",
                },
                letterSpacing: "-0.01em",
                color: "#000",
                mb: "42px",
              }}
            />

            {/* Description */}
            <SplitText
              text="Enrollment For The FREE Innovation Camp 2025 Is Closed. Stay Tuned For Updates On The Innovation Camp 2026."
              sx={{
                width: "100%",
                maxWidth: "472px",
                textAlign: "left",
                fontFamily: poppins.style.fontFamily,
                fontWeight: 400,
                fontSize: {
                  xs: "18px",
                  md: "22px",
                },
                lineHeight: {
                  xs: "30px",
                  md: "36px",
                },
                letterSpacing: "-0.02em",
                color: "#5C5C5C",
                mb: "48px",
              }}
            />

            {/* Button */}
            <Button
              component={Link}
              href="#"
              variant="contained"
              endIcon={<ArrowUpRight size={18} />}
              sx={{
                width: {
                  xs: "220px",
                  md: "274px",
                },
                height: {
                  xs: "52px",
                  md: "60px",
                },
                borderRadius: "999px",
                bgcolor: "#D60E34",
                color: "#fff",
                textTransform: "none",
                fontFamily: poppins.style.fontFamily,
                fontWeight: 500,
                fontSize: "18px",
                boxShadow: "none",

                "&:hover": {
                  bgcolor: "#B80C2C",
                  boxShadow: "none",
                },
              }}
            >
              See Event Recap
            </Button>
          </Box>

          {/* ================= RIGHT CONTENT ================= */}
          <Box
            sx={{
              width: {
                xs: "100%",
                lg: "609px",
              },
              flexShrink: 0,

              "& .swiper": {
                overflow: "hidden",
              },

              "& .swiper-pagination": {
                bottom: "0px !important",
              },

              "& .swiper-pagination-bullet": {
                width: 8,
                height: 8,
                margin: "0 4px !important",
                background: "#D9D9D9",
                opacity: 1,
              },

              "& .swiper-pagination-bullet-active": {
                background: "#000",
              },
            }}
          >
            <Swiper
              key="hero-swiper-loop"
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              speed={800}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              style={{
                paddingBottom: "30px",
              }}
            >
              {images.map((image, index) => (
                <SwiperSlide key={index}>
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: "609px",
                      height: {
                        xs: "300px",
                        md: "428px",
                      },
                      borderRadius: "16px",
                      overflow: "hidden",
                      bgcolor: "#D9D9D9",
                      mx: "auto",
                    }}
                  >
                    <Image
                      src={image}
                      alt={`Hero ${index + 1}`}
                      fill
                      priority={index === 0}
                      style={{
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default HomeHeroSection;