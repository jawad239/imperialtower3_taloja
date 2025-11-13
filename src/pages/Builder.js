import { motion } from "framer-motion";

function BuilderInfo() {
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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{
          width: "90%",
          maxWidth: "1000px",
          backgroundColor: "white",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "40px",
          textAlign: "center",
        }}
        className="builder-box"
      >
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            color: "#b38728",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "20px",
          }}
          className="builder-title"
        >
          About the Builder
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            color: "#333",
            fontSize: "22px",
            marginBottom: "40px",
            fontWeight: "500",
            fontStyle: "italic",
          }}
          className="builder-subtitle"
        >
          “Building Dreams, Strengthening Foundations, and Crafting a Legacy of Trust.”
        </motion.h2>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ marginBottom: "25px" }}
          className="builder-logo-box"
        >
          <img
            src="/images/sm-hitech-logo.png"
            alt="S.M. Hitech Developers Logo"
            style={{ width: "130px", marginBottom: "15px" }}
            className="builder-logo"
          />
          <h2 style={{ color: "#b38728", marginBottom: "5px" }}>S.M. HITECH DEVELOPERS</h2>
          <p style={{ fontStyle: "italic", color: "#666" }}>
            Solid Foundations, Fresh Innovations
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{
            textAlign: "justify",
            fontSize: "17px",
            lineHeight: "1.9",
            color: "#333",
            marginBottom: "30px",
          }}
          className="builder-text"
        >
          <p>
            <strong>S.M. Hitech Developers</strong> is one of the most trusted and dynamic names in
            the realm of real estate and infrastructure development in India. With an unwavering
            vision to transform the urban landscape, the group aims to create architectural marvels
            that blend innovation, sustainability, and modern living.
          </p>

          <p>
            Guided by a team of highly skilled architects, engineers, and professionals with a
            futuristic mindset, <strong>S.M. Hitech</strong> continues to deliver homes and
            commercial spaces that reflect both excellence and elegance. Every project they
            undertake is built on the foundation of{" "}
            <strong>quality, transparency, and perfection</strong> — ensuring that each customer’s
            dream becomes a lifelong reality.
          </p>

          <p>
            Their success lies in their work ethics, precision, and passion for redefining Indian
            infrastructure. Over the years, the group has earned not just recognition but also the{" "}
            <strong>heartfelt appreciation of clients and homeowners</strong>.
          </p>

          <p>
            Whether it's residential towers or commercial landmarks, every creation by S.M. Hitech
            Developers carries a signature of superior craftsmanship and timeless value — shaping
            the future of Navi Mumbai’s skyline.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.hr
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            width: "80%",
            margin: "30px auto",
            borderTop: "2px solid #b38728",
            transformOrigin: "center",
          }}
        />

        {/* Closing Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{
            color: "#b38728",
            fontSize: "20px",
            fontWeight: "600",
            fontStyle: "italic",
          }}
          className="builder-quote"
        >
          “S.M. Hitech Developers — Building not just homes, but happiness that lasts generations.”
        </motion.p>

        {/* RESPONSIVE CSS */}
        <style>
          {`
            @media (max-width: 820px) {
              .builder-box {
                padding: 30px !important;
              }
            }

            @media (max-width: 600px) {
              .builder-title {
                font-size: 30px !important;
              }
              .builder-subtitle {
                font-size: 18px !important;
              }
              .builder-logo {
                width: 100px !important;
              }
              .builder-text {
                font-size: 15px !important;
                line-height: 1.7 !important;
              }
            }

            @media (max-width: 430px) {
              .builder-title {
                font-size: 26px !important;
              }
              .builder-subtitle {
                font-size: 16px !important;
              }
              .builder-logo {
                width: 80px !important;
              }
              .builder-text {
                font-size: 14px !important;
              }
              .builder-quote {
                font-size: 16px !important;
              }
            }
          `}
        </style>
      </motion.div>
    </motion.div>
  );
}

export default BuilderInfo;
