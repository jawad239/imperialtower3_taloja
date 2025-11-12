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
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      style={{ backgroundColor: "#f8f4e3", minHeight: "100vh" }}
    >
      {/* 🔹 Heading Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{
          textAlign: "center",
          paddingTop: "1px",
          paddingBottom: "30px",
        }}
      >
        <h1
          style={{
            color: "#b38728",
            fontSize: "20px",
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
            fontSize: "15px",
            lineHeight: "1.8",
            color: "#444",
            fontFamily: "'Poppins', sans-serif",
            fontStyle: "italic",
          }}
        >
          For life's ever-evolving dreams, there's a space for every aspiration to
          be brought into reality — adding new moments to life. Here, an extensive
          collection of state-of-the-art amenities inspires you to explore deeper
          and experience higher levels of joy and vitality!
        </p>
      </motion.div>

      {/* 🔹 Split Layout: Left = List | Right = Slider */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "start",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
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
            <motion.li whileHover={{ x: 8 }}>🌉 Garden Wooden Bridge & Water Fountain</motion.li>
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
        >
          <Slider {...settings}>
            <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }}>
              <img
                src="/images/amenities1.jpeg"
                alt="Imperial Tower Amenities 1"
                style={{
                  width: "100%",
                  height: "65vh",
                  objectFit: "cover",
                }}
              />
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }}>
              <img
                src="/images/amenities2.jpeg"
                alt="Imperial Tower Amenities 2"
                style={{
                  width: "100%",
                  height: "65vh",
                  objectFit: "cover",
                }}
              />
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }}>
              <img
                src="/images/amenities3.jpeg"
                alt="Imperial Tower Amenities 3"
                style={{
                  width: "100%",
                  height: "65vh",
                  objectFit: "cover",
                }}
              />
            </motion.div>
          </Slider>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Amenities;
