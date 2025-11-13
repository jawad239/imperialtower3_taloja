import { motion } from "framer-motion";

function Overview() {
  const pageStyle = {
    backgroundColor: "#f8f4e3",
    minHeight: "100vh",
    paddingTop: "20px",
    paddingBottom: "60px",
    display: "flex",
    justifyContent: "center",
    paddingLeft: "10px",
    paddingRight: "10px",
  };

  const boxStyle = {
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "50px",
    maxWidth: "900px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  };

  const titleStyle = {
    fontSize: "42px",
    fontWeight: "700",
    color: "#b38728",
    marginBottom: "25px",
    fontFamily: "'Playfair Display', serif",
    letterSpacing: "1px",
  };

  const subHeading = {
    color: "#333",
    fontSize: "20px",
    fontWeight: "600",
    marginTop: "30px",
    marginBottom: "10px",
  };

  const highlightList = {
    listStyle: "none",
    lineHeight: "2",
    textAlign: "left",
    fontSize: "18px",
    color: "#333",
    marginTop: "20px",
    paddingLeft: "0",
  };

  const paragraph = {
    color: "#444",
    fontSize: "18px",
    lineHeight: "1.9",
    marginTop: "20px",
    fontFamily: "'Poppins', sans-serif",
  };

  return (
    <section id="overview">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={pageStyle}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          style={boxStyle}
          className="overview-box"
        >
          <motion.h1
            style={titleStyle}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Project Overview
          </motion.h1>

          <motion.ul
            style={highlightList}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <li>🏢 G + 14 Storeyed Towers offering 1 & 2 BHK Luxury Apartments</li>
            <li>🌆 Spread across 1.8 Acres of premium lifestyle space</li>
            <li>🏗️ Clear Title Transfer Plot with Modern Architecture</li>
            <li>🌿 Open Landscaped Garden & Ground Level Amenities</li>
            <li>🛍️ Separate 2-Floor Shopping Complex for daily convenience</li>
          </motion.ul>

          <motion.h2
            style={subHeading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Why Imperial Tower 3 Stands Apart
          </motion.h2>

          <motion.p
            style={paragraph}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <strong>Imperial Tower 3</strong> is not just a structure — it is a
            lifestyle crafted with vision and passion. Every inch of the project
            embodies <strong>elegance, innovation, and trust</strong> built by{" "}
            <strong>S.M. Hitech Developers</strong>, a name known for redefining
            excellence in Navi Mumbai’s skyline.
          </motion.p>

          <motion.p
            style={paragraph}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
          >
            Designed for those who believe in luxury with purpose — this project
            beautifully brings together <em>comfort, connectivity, and class</em>.
            Experience homes that are a blend of thoughtful planning, premium
            craftsmanship, and enduring quality.
          </motion.p>

          <motion.p
            style={{
              ...paragraph,
              fontStyle: "italic",
              color: "#b38728",
              fontWeight: "600",
              marginTop: "30px",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
          >
            “A landmark that doesn’t just touch the sky — it elevates lifestyles.”
          </motion.p>
        </motion.div>

        {/* 🔹 Responsive CSS */}
        <style>
          {`
            @media (max-width: 768px) {
              .overview-box {
                padding: 28px !important;
              }

              .overview-box h1 {
                font-size: 30px !important;
              }

              .overview-box ul {
                font-size: 16px !important;
                line-height: 1.7 !important;
              }

              .overview-box p {
                font-size: 16px !important;
                line-height: 1.7 !important;
              }
            }

            @media (max-width: 480px) {
              .overview-box {
                padding: 22px !important;
              }

              .overview-box h1 {
                font-size: 26px !important;
              }
            }
          `}
        </style>
      </motion.div>
    </section>
  );
}

export default Overview;
