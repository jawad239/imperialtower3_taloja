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
        >
          For booking inquiries, site visits, or project information — reach out to us.
        </motion.p>

        {/* Address Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ marginBottom: "30px", lineHeight: "1.8" }}
        >
          <h3
            style={{
              color: "#b38728",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            📍 Site Address
          </h3>
          <p
            style={{
              color: "#222",
              fontSize: "16px",
              fontWeight: "500",
            }}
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
          >
            🏢 Booking Office
          </h3>
          <p
            style={{
              color: "#222",
              fontSize: "16px",
              fontWeight: "500",
            }}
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
          >
            99303 57927 / 89760 74536 / 37
          </p>
        </motion.div>

        {/* Footer Note */}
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
        >
          © {new Date().getFullYear()} S.M. Hitech Developers | All Rights Reserved
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default Contact;
