"use client";

import { NAV_ITEMS } from "@/public/data/navigation";
import { ASSETS } from "@/utils/assets";
import { COLORS, CONSTANTS } from "@/utils/enum";
import { ibmPlexSans } from "@/utils/fonts";
import {
  Box,
  Button,
  Collapse,
  Container,
  Drawer,
  IconButton,
  MenuItem,
  Menu as MuiMenu,
  Stack,
  Typography,
} from "@mui/material";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [desktopDropdownItems, setDesktopDropdownItems] = useState<any[]>([]);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(
    null
  );
  const [countryAnchorEl, setCountryAnchorEl] = useState<null | HTMLElement>(null);

  const handleDesktopDropdownOpen = (
    event: React.MouseEvent<HTMLElement>,
    items: any[] = []
  ) => {
    setAnchorEl(event.currentTarget);
    setDesktopDropdownItems(items);
  };

  const handleDesktopDropdownClose = () => {
    setAnchorEl(null);
    setDesktopDropdownItems([]);
  };

  return (
    <>
      <Box
        component="nav"
        sx={{
          height: { xs: "60px", lg: CONSTANTS.NAV_HEIGHT },
          width: "100%",
          position: "fixed",
          top: 0,
          zIndex: 1000,
          backgroundColor: COLORS.WHITE,
          boxShadow: "0px 0px 5px rgba(0,0,0,0.1)",
          borderBottom: `1px solid ${COLORS.BORDER}`,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container maxWidth={false} sx={{ maxWidth: CONSTANTS.MAX_WIDTH }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Link href="/" style={{ textDecoration: "none" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: { xs: "60px", md: "90px", lg: "110px" },
                }}
              >
                <Image
                  src={ASSETS.IMAGES.LOGO}
                  alt="Logo"
                  width={150}
                  height={80}
                  style={{ objectFit: "contain", width: "100%", height: "auto" }}
                />
              </Box>
            </Link>

            <Stack
              direction="row"
              spacing={4}
              alignItems="center"
              sx={{ display: { xs: "none", lg: "flex" } }}
            >
              {NAV_ITEMS.map((item) =>
                item.hasDropdown && item.dropdownItems ? (
                  <Stack
                    key={item.label}
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                    onClick={(event) =>
                      handleDesktopDropdownOpen(event, item.dropdownItems)
                    }
                    sx={{
                      cursor: "pointer",
                      color: COLORS.BLACK,
                      "&:hover": { color: COLORS.SECONDARY },
                      transition: "color 0.2s ease",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: ibmPlexSans.style.fontFamily,
                        fontWeight: 500,
                        fontSize: "14px",
                      }}
                    >
                      {item.label}
                    </Typography>

                    <ChevronDown size={16} strokeWidth={2.5} />
                  </Stack>
                ) : (
                  <Stack
                    key={item.label}
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                    component={Link}
                    href={item.href}
                    sx={{
                      textDecoration: "none",
                      color: COLORS.BLACK,
                      "&:hover": { color: COLORS.SECONDARY },
                      transition: "color 0.2s ease",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: ibmPlexSans.style.fontFamily,
                        fontWeight: 500,
                        fontSize: "14px",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Stack>
                )
              )}
            </Stack>

            <MuiMenu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleDesktopDropdownClose}
              disableScrollLock={true}
              disableAutoFocusItem={true}
              autoFocus={false}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1.5,
                    borderRadius: "12px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                    minWidth: 220,
                  },
                }
              }}
            >
              {desktopDropdownItems.map((dropdownItem) => (
                <MenuItem
                  key={dropdownItem.href}
                  component={Link}
                  href={dropdownItem.href}
                  onClick={handleDesktopDropdownClose}
                  sx={{
                    fontFamily: ibmPlexSans.style.fontFamily,
                    fontWeight: 500,
                    fontSize: "14px",
                    py: 1.2,
                  }}
                >
                  {dropdownItem.label}
                </MenuItem>
              ))}
            </MuiMenu>

            <Box
              sx={{
                display: { xs: "none", lg: "flex" },
                justifyContent: "flex-end",
                position: "relative",
              }}
              onMouseEnter={(e) => setCountryAnchorEl(e.currentTarget)}
              onMouseLeave={() => setCountryAnchorEl(null)}
            >
              <Button
                variant="text"
                endIcon={
                  <ChevronDown
                    size={18}
                    style={{
                      transform: Boolean(countryAnchorEl) ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                }
                sx={{
                  px: 1,
                  py: 0.5,
                  textTransform: "none",
                  fontFamily: ibmPlexSans.style.fontFamily,
                  fontWeight: 500,
                  fontSize: "14px",
                  color: COLORS.BLACK,
                  "&:hover": {
                    color: COLORS.SECONDARY,
                    backgroundColor: "transparent",
                  },
                }}
              >
                Select Country
              </Button>

              <MuiMenu
                anchorEl={countryAnchorEl}
                open={Boolean(countryAnchorEl)}
                onClose={() => setCountryAnchorEl(null)}
                disableScrollLock={true}
                disableAutoFocusItem={true}
                autoFocus={false}
                slotProps={{
                  list: {
                    onMouseLeave: () => setCountryAnchorEl(null),
                  },
                  paper: {
                    sx: {
                      mt: 1,
                      borderRadius: "12px",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                      minWidth: 150,
                      pointerEvents: "auto",
                    },
                  }
                }}
                sx={{ pointerEvents: "none" }}
              >
                <MenuItem
                  component={Link}
                  href="https://india.topyounginnovators.com"
                  sx={{ fontFamily: ibmPlexSans.style.fontFamily, fontSize: "14px", py: 1.2 }}
                >
                  India
                </MenuItem>
                <MenuItem
                  component={Link}
                  href="https://dev.america.topyounginnovators.org/"
                  sx={{ fontFamily: ibmPlexSans.style.fontFamily, fontSize: "14px", py: 1.2 }}
                >
                  USA
                </MenuItem>
                <MenuItem
                  component={Link}
                  href="https://uae.topyounginnovators.com"
                  sx={{ fontFamily: ibmPlexSans.style.fontFamily, fontSize: "14px", py: 1.2 }}
                >
                  UAE
                </MenuItem>
              </MuiMenu>
            </Box>

            <IconButton
              onClick={() => setOpen(true)}
              sx={{ display: { xs: "flex", lg: "none" } }}
            >
              <Menu size={28} />
            </IconButton>
          </Stack>
        </Container>
      </Box>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, height: "100%", p: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 4 }}>
            <IconButton onClick={() => setOpen(false)}>
              <X size={28} />
            </IconButton>
          </Box>

          <Stack spacing={2.5}>
            {NAV_ITEMS.map((item) => {
              const hasDropdown = item.hasDropdown && item.dropdownItems;

              if (hasDropdown) {
                const isOpen = mobileOpenDropdown === item.label;

                return (
                  <Box key={item.label}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      onClick={() =>
                        setMobileOpenDropdown(isOpen ? null : item.label)
                      }
                      sx={{
                        cursor: "pointer",
                        color: COLORS.BLACK,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: ibmPlexSans.style.fontFamily,
                          fontWeight: 500,
                          fontSize: "18px",
                        }}
                      >
                        {item.label}
                      </Typography>

                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </Stack>

                    <Collapse in={isOpen} timeout="auto" unmountOnExit>
                      <Stack spacing={1.5} sx={{ pl: 2, pt: 2 }}>
                        {item.dropdownItems?.map((dropdownItem) => (
                          <Typography
                            key={dropdownItem.href}
                            component={Link}
                            href={dropdownItem.href}
                            onClick={() => setOpen(false)}
                            sx={{
                              fontFamily: ibmPlexSans.style.fontFamily,
                              fontWeight: 500,
                              fontSize: "15px",
                              textDecoration: "none",
                              color: COLORS.TEXT_MUTED,
                              "&:hover": {
                                color: COLORS.SECONDARY,
                              },
                            }}
                          >
                            {dropdownItem.label}
                          </Typography>
                        ))}
                      </Stack>
                    </Collapse>
                  </Box>
                );
              }

              return (
                <Stack
                  key={item.label}
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  component={Link}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  sx={{
                    textDecoration: "none",
                    color: COLORS.BLACK,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: ibmPlexSans.style.fontFamily,
                      fontWeight: 500,
                      fontSize: "18px",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Stack>
              );
            })}

            <Box>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                onClick={() =>
                  setMobileOpenDropdown(mobileOpenDropdown === "Select Country" ? null : "Select Country")
                }
                sx={{
                  cursor: "pointer",
                  color: COLORS.BLACK,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: ibmPlexSans.style.fontFamily,
                    fontWeight: 500,
                    fontSize: "18px",
                  }}
                >
                  Select Country
                </Typography>
                <ChevronDown
                  size={18}
                  style={{
                    transform: mobileOpenDropdown === "Select Country" ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </Stack>
              <Collapse in={mobileOpenDropdown === "Select Country"} timeout="auto" unmountOnExit>
                <Stack spacing={1.5} sx={{ pl: 2, pt: 2 }}>
                  <Typography
                    component={Link}
                    href="https://india.topyounginnovators.com"
                    onClick={() => setOpen(false)}
                    sx={{
                      fontFamily: ibmPlexSans.style.fontFamily,
                      fontWeight: 500,
                      fontSize: "15px",
                      textDecoration: "none",
                      color: COLORS.TEXT_MUTED,
                      "&:hover": { color: COLORS.SECONDARY },
                    }}
                  >
                    India
                  </Typography>
                  <Typography
                    component={Link}
                    href="https://dev.america.topyounginnovators.org/"
                    onClick={() => setOpen(false)}
                    sx={{
                      fontFamily: ibmPlexSans.style.fontFamily,
                      fontWeight: 500,
                      fontSize: "15px",
                      textDecoration: "none",
                      color: COLORS.TEXT_MUTED,
                      "&:hover": { color: COLORS.SECONDARY },
                    }}
                  >
                    USA
                  </Typography>
                  <Typography
                    component={Link}
                    href="https://uae.topyounginnovators.com"
                    onClick={() => setOpen(false)}
                    sx={{
                      fontFamily: ibmPlexSans.style.fontFamily,
                      fontWeight: 500,
                      fontSize: "15px",
                      textDecoration: "none",
                      color: COLORS.TEXT_MUTED,
                      "&:hover": { color: COLORS.SECONDARY },
                    }}
                  >
                    UAE
                  </Typography>
                </Stack>
              </Collapse>
            </Box>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;