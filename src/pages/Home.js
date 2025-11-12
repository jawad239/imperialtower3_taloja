import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

function Home() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{ overflow: "hidden", backgroundColor: "#f8f4e3" }}
    >
      {/* 🔹 Image Slider Section */}
      <Slider {...settings}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/1.jpeg"
            alt="Imperial Tower 3 View 1"
            style={{ width: "100%", height: "85vh", objectFit: "cover" }}
          />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/2.jpeg"
            alt="Imperial Tower 3 View 2"
            style={{ width: "100%", height: "85vh", objectFit: "cover" }}
          />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/3.jpeg"
            alt="Imperial Tower 3 View 3"
            style={{
              width: "100%",
              height: "85vh",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/4.jpeg"
            alt="Imperial Tower 3 View 4"
            style={{ width: "100%", height: "85vh", objectFit: "cover" }}
          />
        </motion.div>
      </Slider>

      {/* 🔹 Welcome Section with Smooth Fade */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        style={{
          padding: "60px 30px",
          textAlign: "center",
          backgroundColor: "#f8f4e3",
        }}
      >
        <h2
          style={{
            fontSize: "38px",
            color: "#b38728",
            fontWeight: "700",
            marginBottom: "20px",
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "1px",
          }}
        >
          Welcome to Imperial Tower 3
        </h2>

        <p
          style={{
            fontSize: "20px",
            color: "#333",
            lineHeight: "1.8",
            maxWidth: "900px",
            margin: "0 auto",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Experience <strong>modern luxury living</strong> at its finest —  
          where elegance meets comfort.  
          Discover <strong>spacious apartments</strong>, world-class amenities,  
          and peaceful surroundings crafted with passion and precision  
          by <strong>S.M. Hitech Developers</strong>.
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          style={{
            marginTop: "30px",
            fontSize: "18px",
            color: "#555",
            fontStyle: "italic",
          }}
        >
          “Designed for a lifestyle that blends tranquility, beauty, and urban convenience.”
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default Home;
