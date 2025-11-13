import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

function Amenities() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
  };

  return (
    <section id="amenities">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ backgroundColor: "#f8f4e3", minHeight: "100vh", padding: "10px" }}
      >
        {/* 🔹 Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            textAlign: "center",
            paddingBottom: "30px",
          }}
        >
          <h1
            style={{
              color: "#b38728",
              fontSize: "24px",
              marginBottom: "10px",
              fontWeight: "700",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Project Amenities
          </h1>

          <p
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              fontSize: "16px",
              lineHeight: "1.8",
              color: "#444",
              fontFamily: "'Poppins', sans-serif",
              fontStyle: "italic",
              padding: "0 10px",
            }}
          >
            For life's ever-evolving dreams, there's a space for every aspiration to be
            brought into reality...
          </p>
        </motion.div>

        {/* 🔹 Split Layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="amenities-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "10px",
            alignItems: "flex-start",
          }}
        >
          {/* Left: List */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            style={{
              textAlign: "left",
              paddingLeft: "20px",
            }}
          >
            <h2
              style={{
                color: "#b38728",
                marginBottom: "20px",
                fontWeight: "700",
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
              }}
            >
              Amenities Include
            </h2>

            <ul
              style={{
                listStyleType: "none",
                paddingLeft: "0",
                lineHeight: "2",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "18px",
                color: "#333",
              }}
            >
              <motion.li whileHover={{ x: 8 }}>🌿 Landscape Garden</motion.li>
              <motion.li whileHover={{ x: 8 }}>🏊 Swimming Pool</motion.li>
              <motion.li whileHover={{ x: 8 }}>🪵 Wooden Deck Seating</motion.li>
              <motion.li whileHover={{ x: 8 }}>🧒 Kids Play Area</motion.li>
              <motion.li whileHover={{ x: 8 }}>🛖 Gazebo Seating</motion.li>
              <motion.li whileHover={{ x: 8 }}>🪑 Wooden Seating Bencher</motion.li>
              <motion.li whileHover={{ x: 8 }}>🏏 Cricket Practice Net</motion.li>
              <motion.li whileHover={{ x: 8 }}>🏃 Jogging Track</motion.li>
              <motion.li whileHover={{ x: 8 }}>💧 Water Fountain & Stone Statue</motion.li>
              <motion.li whileHover={{ x: 8 }}>🌉 Wooden Bridge & Fountain</motion.li>
              <motion.li whileHover={{ x: 8 }}>🌳 Tree Plantation</motion.li>
              <motion.li whileHover={{ x: 8 }}>🏋️ Fitness Center</motion.li>
            </ul>
          </motion.div>

          {/* Right: Image Slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.9 }}
            style={{
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 0 15px rgba(0,0,0,0.2)",
            }}
            className="amenities-slider"
          >
            <Slider {...settings}>
              <img
                src="/images/amenities1.jpeg"
                alt=""
                style={{ width: "100%", height: "55vh", objectFit: "cover" }}
              />
              <img
                src="/images/amenities2.jpeg"
                alt=""
                style={{ width: "100%", height: "55vh", objectFit: "cover" }}
              />
              <img
                src="/images/amenities3.jpeg"
                alt=""
                style={{ width: "100%", height: "55vh", objectFit: "cover" }}
              />
            </Slider>
          </motion.div>
        </motion.div>

        {/* 🔹 MOBILE RESPONSIVE CSS */}
        <style>
          {`
            @media (max-width: 850px) {
              .amenities-grid {
                grid-template-columns: 1fr;
                padding: 5px;
              }

              .amenities-slider img {
                height: 40vh !important;
              }

              .amenities-grid h2 {
                font-size: 20px !important;
              }

              .amenities-grid ul {
                font-size: 16px !important;
              }
            }

            @media (max-width: 480px) {
              .amenities-grid {
                padding: 0;
              }

              .amenities-slider img {
                height: 32vh !important;
              }
            }
          `}
        </style>
      </motion.div>
    </section>
  );
}

export default Amenities;
