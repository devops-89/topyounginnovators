"use client";

import { Box, Container, Grid, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import { Colors } from "@/utils/enum";
import { ibmPlexSans, poppins } from "@/utils/fonts";
import { WEBSITE_DATA } from "@/utils/website";
import ScrollReveal from "@/components/widgets/common/ScrollReveal";

const GlobalHeadlinesSection = () => {
  const { globalHeadlines } = WEBSITE_DATA.home;

  if (!globalHeadlines) return null;

  return (
    <Box
      id="global-headlines"
      sx={{
        backgroundColor: Colors.WHITE,
        pt: "0px",
        pb: { xs: "40px", md: "60px" },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1160px",
          mx: "auto",
          px: { xs: 2, lg: 0 },
        }}
      >
        <ScrollReveal>
          <Box sx={{ mb: 6, textAlign: "center" }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontWeight: 600,
                fontSize: { xs: 24, md: 32 },
                color: Colors.PRIMARY,
                mb: 1,
              }}
            >
              {globalHeadlines.title}
            </Typography>
            <Typography
              component="h3"
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontWeight: 700,
                fontSize: { xs: 32, md: 48 },
                color: Colors.BLACK,
              }}
            >
              {globalHeadlines.subtitle}
            </Typography>
          </Box>
        </ScrollReveal>

        {globalHeadlines.groups.map((group, idx) => (
          <Box key={group.year} sx={{ mb: idx === globalHeadlines.groups.length - 1 ? 0 : 6 }}>
            <Typography
              component="h4"
              sx={{
                fontFamily: poppins.style.fontFamily,
                fontWeight: 600,
                fontSize: { xs: 24, md: 32 },
                color: Colors.BLACK,
                mb: 4,
                textAlign: "left",
                borderBottom: `2px solid ${Colors.BORDER}`,
                pb: 2,
              }}
            >
              {group.year}
            </Typography>

            <ScrollReveal delay={0.2}>
              <Grid container spacing={4} justifyContent="center">
              {group.articles.map((article, idx) => (
                <Grid key={idx} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                    }}
                  >
                    <Box
                      component={Link}
                      href={article.href}
                      target="_blank"
                      sx={{
                        display: "block",
                        position: "relative",
                        width: "100%",
                        paddingTop: "56.25%",
                        borderRadius: 2,
                        overflow: "hidden",
                        mb: 2,
                        border: `1px solid ${Colors.BORDER}`,
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                        },
                      }}
                    >
                      <Image
                        src={article.image}
                        alt={article.publisher}
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </Box>

                    <Typography
                      component={Link}
                      href={article.href}
                      target="_blank"
                      sx={{
                        fontFamily: poppins.style.fontFamily,
                        fontWeight: 600,
                        fontSize: 18,
                        color: Colors.BLACK,
                        textDecoration: "none",
                        mb: 1,
                        "&:hover": {
                          color: Colors.SECONDARY,
                        },
                      }}
                    >
                      {article.publisher}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: ibmPlexSans.style.fontFamily,
                        fontWeight: 400,
                        fontSize: 14,
                        color: Colors.TEXT_MUTED,
                        mb: 1,
                      }}
                    >
                      {article.date}
                    </Typography>

                    <Typography
                      component={Link}
                      href={article.href}
                      target="_blank"
                      sx={{
                        fontFamily: ibmPlexSans.style.fontFamily,
                        fontWeight: 500,
                        fontSize: 14,
                        color: Colors.SECONDARY,
                        textDecoration: "none",
                        mt: "auto",
                        "&:hover": {
                          textDecoration: "underline",
                        },
                      }}
                    >
                      Read article here
                    </Typography>
                  </Box>
                </Grid>
              ))}
              </Grid>
            </ScrollReveal>
          </Box>
        ))}
      </Container>
    </Box>
  );
};

export default GlobalHeadlinesSection;
