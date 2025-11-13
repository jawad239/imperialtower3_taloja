import { motion } from "framer-motion";

function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      style={{
        backgroundColor: "#f8f4e3",
        minHeight: "100vh",
        paddingTop: "10px",
        paddingBottom: "60px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          width: "90%",
          maxWidth: "1000px",
          backgroundColor: "white",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          padding: "50px",
          textAlign: "center",
          fontFamily: "'Poppins', sans-serif",
        }}
        className="contact-box"
      >
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            color: "#b38728",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "15px",
            fontFamily: "'Playfair Display', serif",
          }}
          className="contact-title"
        >
          Contact Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            color: "#333",
            fontSize: "18px",
            marginBottom: "40px",
            fontWeight: "500",
          }}
          className="contact-sub"
        >
          For booking inquiries, site visits, or project information — reach out to us.
        </motion.p>

        {/* Address Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ marginBottom: "30px", lineHeight: "1.8" }}
          className="contact-section"
        >
          <h3
            style={{
              color: "#b38728",
              fontWeight: "700",
              marginBottom: "8px",
            }}
            className="contact-heading"
          >
            📍 Site Address
          </h3>
          <p
            style={{
              color: "#222",
              fontSize: "16px",
              fontWeight: "500",
            }}
            className="contact-text"
          >
            Survey No. 1/1/4, 1/1/5 & 1/8/A, at Koynavale Village,<br />
            Near RTO, Taloja, Phase - 2, Navi Mumbai, Maharashtra - 410208
          </p>

          <h3
            style={{
              color: "#b38728",
              fontWeight: "700",
              marginTop: "25px",
              marginBottom: "8px",
            }}
            className="contact-heading"
          >
            🏢 Booking Office
          </h3>
          <p
            style={{
              color: "#222",
              fontSize: "16px",
              fontWeight: "500",
            }}
            className="contact-text"
          >
            Shop No. 7 & 8, SM River, Plot No. 16, Sector - 08, Taloja, Phase - 1, Navi Mumbai - 410208
            <br />
            <strong>Email:</strong>{" "}
            <a
              href="mailto:smhitech7865@gmail.com"
              style={{
                color: "#b38728",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              smhitech7865@gmail.com
            </a>
          </p>
        </motion.div>

        {/* Contact Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ marginBottom: "30px" }}
        >
          <h3
            style={{
              color: "#b38728",
              fontWeight: "700",
              marginBottom: "10px",
            }}
            className="contact-heading"
          >
            📞 For Booking Contact
          </h3>
          <p
            style={{
              fontSize: "20px",
              fontWeight: "700",
              color: "#333",
              letterSpacing: "1px",
            }}
            className="contact-phone"
          >
            99303 57927 / 89760 74536 / 37
          </p>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{
            color: "#777",
            fontSize: "14px",
            marginTop: "40px",
            fontStyle: "italic",
          }}
          className="contact-footer"
        >
          © {new Date().getFullYear()} S.M. Hitech Developers | All Rights Reserved
        </motion.p>

        {/* RESPONSIVE CSS */}
        <style>
          {`
            @media (max-width: 768px) {
              .contact-box {
                padding: 35px !important;
              }
              .contact-title {
                font-size: 30px !important;
              }
              .contact-sub {
                font-size: 16px !important;
              }
            }

            @media (max-width: 480px) {
              .contact-box {
                padding: 25px !important;
              }
              .contact-title {
                font-size: 26px !important;
              }
              .contact-sub {
                font-size: 15px !important;
              }
              .contact-text {
                font-size: 14px !important;
                line-height: 1.6 !important;
              }
              .contact-heading {
                font-size: 16px !important;
              }
              .contact-phone {
                font-size: 17px !important;
              }
              .contact-footer {
                font-size: 13px !important;
              }
            }

            @media (max-width: 360px) {
              .contact-title {
                font-size: 23px !important;
              }
              .contact-sub {
                font-size: 14px !important;
              }
              .contact-text {
                font-size: 13px !important;
              }
              .contact-phone {
                font-size: 16px !important;
                letter-spacing: 0.5px !important;
              }
            }
          `}
        </style>
      </motion.div>
    </motion.div>
  );
}

export default Contact;
