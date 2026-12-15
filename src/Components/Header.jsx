import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import "../Assets/CSS/Header.css";
import dp from "../Assets/Images/ashutosh.webp";
import { NAV_ITEMS } from "../constants/portfolioData";

const Header = (props) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      let currentSection = "#home";

      NAV_ITEMS.forEach((item) => {
        const section = document.querySelector(item.href);

        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= scrollPosition
        ) {
          currentSection = item.href;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDrawer = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleNavigation = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        className="portfolio-header"
        component="header"
        position="fixed"
        elevation={0}
      >
        <Toolbar className="header-toolbar">
          {/* Mobile / Tablet Menu */}
          <IconButton
            aria-label="Open navigation menu"
            className="mobile-menu-button"
            onClick={toggleDrawer}
          >
            <MenuIcon />
          </IconButton>

          {/* Brand */}
          <Typography
            component="a"
            href="#home"
            className="portfolio-brand"
            aria-label="Ashutosh Bajpai Home"
            onClick={() => handleNavigation("#home")}
          >
            ASHUTOSH <span>BAJPAI</span>
          </Typography>

          {/* Desktop Navigation */}
          <Box component="nav" className="desktop-navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <Typography
                  key={item.href}
                  component="a"
                  href={item.href}
                  className={`desktop-nav-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.label}
                </Typography>
              );
            })}
          </Box>

          {/* Profile */}
          <Avatar src={dp} alt="Ashutosh Bajpai" className="header-avatar" />
        </Toolbar>
      </AppBar>

      {/* Mobile / Tablet Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={toggleDrawer}
        ModalProps={{ keepMounted: true }} // Better open performance on mobile.
        PaperProps={{
          className: "mobile-drawer",
        }}
      >
        <Box className="drawer-header">
          <Typography className="drawer-brand">
            ASHUTOSH <span>BAJPAI</span>
          </Typography>

          <IconButton
            className="drawer-close-icon"
            onClick={toggleDrawer}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List className="mobile-navigation-list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <ListItemButton
                key={item.href}
                component="a"
                href={item.href}
                onClick={() => handleNavigation(item.href)}
                className={`mobile-nav-link ${isActive ? "active" : ""}`}
              >
                <ListItemText primary={item.label} className="menu-label" />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </>
  );
};

export default Header;
