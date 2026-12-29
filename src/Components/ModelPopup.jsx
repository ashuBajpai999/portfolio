import React from "react";

import WhatsApp from "@mui/icons-material/WhatsApp";
import Call from "@mui/icons-material/Call";
import Close from "@mui/icons-material/Close";
import ArrowForward from "@mui/icons-material/ArrowForward";
import Favorite from "@mui/icons-material/Favorite";

import Dialog from "@mui/material/Dialog";

import "../Assets/CSS/ModelPopup.css";

const ModelPopup = ({ open, onClose }) => {
  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER;

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${phoneNumber.replace("+", "")}?text=${encodeURIComponent(
        "Hello Ashutosh!!!",
      )}`,
      "_blank",
      "noopener,noreferrer",
    );

    onClose();
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth={false}
      scroll="paper"
      aria-labelledby="contact-modal-title"
      PaperProps={{
        className: "contact-modal-paper",
      }}
      BackdropProps={{
        className: "contact-modal-backdrop",
      }}
    >
      <div className="contact-modal">
        {/* BORDER HOTSPOTS */}

        <div className="modal-border-effects">
          <span className="modal-spark spark-1" />
          <span className="modal-spark spark-2" />
          <span className="modal-spark spark-3" />
          <span className="modal-spark spark-4" />
          <span className="modal-spark spark-5" />
          <span className="modal-spark spark-6" />
          <span className="modal-spark spark-7" />
          <span className="modal-spark spark-8" />
        </div>

        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="modal-close-button"
          onClick={onClose}
          aria-label="Close contact dialog"
        >
          <Close />
        </button>

        {/* HEADER */}

        <div className="modal-header">
          <div className="modal-header-icon">
            <div className="modal-whatsapp-orbit">
              <WhatsApp />
            </div>
          </div>

          <div className="modal-header-divider" />

          <div className="modal-header-content">
            <h2 id="contact-modal-title">
              Let's <span>Connect</span>
            </h2>

            <p>
              Choose your preferred way to get in touch with me. I'm always
              happy to connect!
            </p>
          </div>
        </div>

        {/* HEADER DIVIDER */}

        <div className="modal-section-divider">
          <span />
          <span />
          <span />
        </div>

        {/* CONTACT OPTIONS */}

        <div className="modal-options">
          {/* WHATSAPP CARD */}

          <div className="modal-option-card">
            <div className="modal-option-icon whatsapp-icon">
              <WhatsApp />
            </div>

            <h3>WhatsApp</h3>

            <p>Let's connect and discuss your ideas directly.</p>

            <button
              type="button"
              className="modal-action-button"
              onClick={handleWhatsApp}
            >
              <WhatsApp />

              <span>Chat on WhatsApp</span>

              <ArrowForward />
            </button>
          </div>

          {/* CALL CARD */}

          <div className="modal-option-card">
            <div className="modal-option-icon call-icon">
              <Call />
            </div>

            <h3>Direct Call</h3>

            <p>Have something to discuss? Let's talk directly.</p>

            <button
              type="button"
              className="modal-action-button"
              onClick={handleCall}
            >
              <Call />

              <span>Call Now</span>

              <ArrowForward />
            </button>
          </div>
        </div>

        {/* BOTTOM DIVIDER */}

        <div className="modal-section-divider modal-bottom-divider">
          <span />
        </div>

        {/* FOOTER */}

        <div className="modal-footer">
          <Favorite />

          <p>Looking forward to connecting with you!</p>
        </div>
      </div>
    </Dialog>
  );
};

export default ModelPopup;
