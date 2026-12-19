import { useState } from "react";

import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import CopyrightRoundedIcon from "@mui/icons-material/CopyrightRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";

import ModelPopup from "./ModelPopup";

import "../Assets/CSS/Footer.css";

const Footer = () => {
  const [open, setOpen] = useState(false);

  const email = "ashutoshbajpai512@gmail.com";

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  const mailtoUrl = isMobile
    ? `mailto:${email}?subject=Recruitment%20Process`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Recruitment%20Process`;

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <LinkedInIcon />,
      url: "https://in.linkedin.com/in/ashutosh-bajpai-6b8baa152",
      className: "linkedin",
    },
    {
      name: "GitHub",
      icon: <GitHubIcon />,
      url: "https://github.com/ashuBajpai999/",
      className: "github",
    },

    // Add your YouTube and Instagram profile URLs here
    // when available.
  ];

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      {/* Decorative Background */}
      <div className="footer-decoration" />

      {/* Top Timeline */}
      <div className="footer-top-line">
        <button
          className="footer-back-top"
          onClick={handleBackToTop}
          aria-label="Back to top"
          type="button"
        >
          <ArrowUpwardRoundedIcon />
        </button>
      </div>

      {/* Main Footer Cards */}
      <div className="footer-container">
        {/* CONTACT CARD */}
        <div className="footer-card contact-card">
          <div className="footer-card-heading">
            <MailOutlineRoundedIcon className="footer-heading-icon" />

            <span className="footer-heading-divider" />

            <h3>
              Contact <span>Me</span>
            </h3>
          </div>

          <p className="footer-card-description">
            Feel free to reach out for collaborations
            <br />
            or just a friendly hello!
          </p>

          <div className="footer-contact-actions">
            <a
              href={mailtoUrl}
              target={isMobile ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="footer-contact-button"
            >
              <MailOutlineRoundedIcon />
              <span>{email}</span>
            </a>

            <button
              type="button"
              className="footer-contact-button"
              onClick={() => setOpen(true)}
            >
              <PhoneRoundedIcon />
              <span>+91 8299582099</span>
            </button>
          </div>
        </div>

        {/* SOCIAL CARD */}
        <div className="footer-card social-card">
          <div className="footer-card-heading">
            <GroupsRoundedIcon className="footer-heading-icon" />

            <span className="footer-heading-divider" />

            <h3>
              Social <span>Address</span>
            </h3>
          </div>

          <p className="footer-card-description">
            Connect with me on social platforms.
          </p>

          <div className="footer-social-actions">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-social-button ${social.className}`}
                aria-label={social.name}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* COPYRIGHT CARD */}
        <div className="footer-card copyright-card">
          <div className="footer-copyright-top">
            <CopyrightRoundedIcon className="footer-copyright-icon" />

            <span className="footer-heading-divider" />

            <p>© {new Date().getFullYear()} | All rights reserved.</p>
          </div>

          <div className="footer-copyright-divider" />

          <div className="footer-developer">
            <p>
              Designed & Developed with
              <FavoriteRoundedIcon className="footer-heart" />
              by
            </p>

            <h3>Ashutosh Bajpai</h3>

            <span className="footer-name-underline" />
          </div>
        </div>
      </div>

      {/* Bottom Decorative Strip */}
      <div className="footer-bottom">
        <div className="footer-bottom-line" />

        <p className="footer-tagline">
          BUILD <span>•</span> INNOVATE <span>•</span> INSPIRE
        </p>
      </div>

      <ModelPopup open={open} onClose={() => setOpen(false)} />
    </footer>
  );
};

export default Footer;
