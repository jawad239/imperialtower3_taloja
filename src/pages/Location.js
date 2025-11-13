import { motion } from "framer-motion";

function Location() {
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
          maxWidth: "1200px",
          backgroundColor: "white",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "40px",
        }}
        className="location-box"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ textAlign: "center", marginBottom: "30px" }}
          className="location-header"
        >
          <h1
            style={{
              color: "#b38728",
              fontSize: "36px",
              fontWeight: "700",
            }}
          >
            Location Highlights
          </h1>
          <p style={{ color: "#555", fontSize: "18px" }}>
            Enjoy excellent connectivity from Imperial Tower 3 to all major
            landmarks of Navi Mumbai.
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "flex-start",
            gap: "40px",
          }}
          className="location-grid"
        >
          {/* Left List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Pendhar Metro Station – 2 Min",
                "Proposed Taloja–Dombivli Metro – 5 Min",
                "Taloja Railway Station – 5 Min",
                "Upcoming Navi Mumbai Coastal Road – 5 Min",
                "Sion–Panvel Highway – 10 Min",
                "Central Park & Golf Course – 10 Min",
                "ISKON Temple – 10 Min",
                "Tata Memorial Hospital – 10 Min",
                "Proposed Corporate Park (Next BKC) – 10 Min",
                "Proposed Turbhe–Kharghar Tunnel – 10 Min",
                "Kharghar Railway Station – 15 Min",
                "Navi Mumbai International Airport – 30 Min",
                "Atal Setu Sea Link – 45 Min",
                "Educational, Entertainment, Market nearby",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
                  whileHover={{ x: 5, color: "#b38728" }}
                  style={{
                    fontSize: "17px",
                    color: "#333",
                    marginBottom: "12px",
                    paddingLeft: "30px",
                    position: "relative",
                    cursor: "default",
                  }}
                  className="location-list"
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "2px",
                      color: "#b38728",
                      fontWeight: "bold",
                    }}
                  >
                    ⟡
                  </span>{" "}
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            style={{
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            }}
            className="location-map"
          >
            <iframe
              title="Imperial Tower 3 Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0915712065613!2d73.09380177497142!3d19.013011982177143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1cbd29e1a39%3A0x86129dcd33d77b0!2sTaloja%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </motion.div>

        {/* RESPONSIVE CSS */}
        <style>
          {`
            @media (max-width: 900px) {
              .location-grid {
                grid-template-columns: 1fr !important;
                gap: 20px !important;
              }

              .location-map iframe {
                height: 320px !important;
              }
            }

            @media (max-width: 600px) {
              .location-box {
                padding: 20px !important;
              }

              .location-header h1 {
                font-size: 28px !important;
              }

              .location-header p {
                font-size: 16px !important;
              }

              .location-list {
                font-size: 15px !important;
                padding-left: 20px !important;
              }
            }

            @media (max-width: 430px) {
              .location-map iframe {
                height: 260px !important;
              }
            }
          `}
        </style>
      </motion.div>
    </motion.div>
  );
}

export default Location;
