import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FloorPlans() {
  const [activeTab, setActiveTab] = useState("1BHK");
  const [showForm, setShowForm] = useState(false);

  const floorData = {
    "1BHK": [
      { area: "630 Sq. Ft.", type: "1 BHK", price: "₹ 35 Lacs*" },
      { area: "650 Sq. Ft.", type: "1 BHK", price: "₹ 33.80 Lacs*" },
      { area: "675 Sq. Ft.", type: "1 BHK", price: "₹ 35.10 Lacs*" },
    ],
    "2BHK": [
      { area: "830 Sq. Ft.", type: "2 BHK", price: "₹ 47 Lacs*" },
      { area: "900 Sq. Ft.", type: "2 BHK", price: "On Request" },
    ],
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      style={{ backgroundColor: "#f8f4e3", minHeight: "100vh", paddingBottom: "80px" }}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          textAlign: "center",
          paddingTop: "90px",
          marginBottom: "30px"
        }}
        className="floor-header"
      >
        <h1 style={{ color: "#b38728", fontSize: "36px", fontWeight: "700" }}>
          Floor Plans & Costing
        </h1>
        <p style={{ color: "#555", fontSize: "18px" }}>
          Explore your perfect home option with well-planned layouts and transparent pricing.
        </p>
      </motion.div>

      {/* Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "15px",
          padding: "30px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}
        className="floor-box"
      >
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="tabs"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginBottom: "25px",
            flexWrap: "wrap"
          }}
        >
          {["1BHK", "2BHK"].map((tab) => (
            <div
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                cursor: "pointer",
                fontWeight: "600",
                color: activeTab === tab ? "#b38728" : "#555",
                borderBottom: activeTab === tab ? "2px solid #b38728" : "2px solid transparent",
                paddingBottom: "5px",
                fontSize: "18px"
              }}
            >
              {tab.replace("BHK", " BHK")}
            </div>
          ))}
        </motion.div>

        {/* Table */}
        <motion.table
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="floor-table"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
            marginBottom: "20px"
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#b38728", color: "white", fontSize: "16px" }}>
              <th style={{ padding: "10px" }}>Carpet Area</th>
              <th style={{ padding: "10px" }}>Type</th>
              <th style={{ padding: "10px" }}>Special Price</th>
            </tr>
          </thead>
          <tbody>
            {floorData[activeTab].map((row, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                style={{ borderBottom: "1px solid #ddd" }}
              >
                <td style={{ padding: "10px" }}>{row.area}</td>
                <td style={{ padding: "10px" }}>{row.type}</td>
                <td style={{ padding: "10px", color: "#b38728", fontWeight: "600" }}>
                  {row.price}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>

        {/* Contact Button */}
        <div style={{ textAlign: "center" }}>
          <motion.button
            onClick={() => setShowForm(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            style={{
              backgroundColor: "#b38728",
              color: "white",
              padding: "10px 25px",
              fontSize: "16px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Contact Now
          </motion.button>
        </div>
      </motion.div>

      {/* Pop-up */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "fixed",
              top: 0, left: 0,
              width: "100%", height: "100%",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 999
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="popup-box"
              style={{
                position: "relative",
                backgroundColor: "white",
                borderRadius: "10px",
                padding: "30px",
                width: "350px",
                textAlign: "center",
                boxShadow: "0 0 10px rgba(0,0,0,0.3)"
              }}
            >
              {/* X Button */}
              <span
                onClick={() => setShowForm(false)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "15px",
                  cursor: "pointer",
                  fontSize: "20px",
                  color: "#555"
                }}
              >
                ✖
              </span>

              <h2 style={{ color: "#b38728", marginBottom: "20px" }}>
                Send Me Costing Details
              </h2>

              <input
                type="text"
                placeholder="Name"
                className="popup-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "5px"
                }}
              />
              <input
                type="text"
                placeholder="Mobile"
                className="popup-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "5px"
                }}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="popup-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "15px",
                  border: "1px solid #ccc",
                  borderRadius: "5px"
                }}
              />

              {/* Buttons */}
              <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backgroundColor: "#b38728",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Send Now
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setShowForm(false)}
                  style={{
                    backgroundColor: "#ccc",
                    color: "black",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESPONSIVE CSS */}
      <style>
        {`
          @media (max-width: 768px) {

            .floor-header h1 {
              font-size: 28px !important;
            }

            .floor-header p {
              font-size: 16px !important;
            }

            .tabs {
              gap: 20px !important;
            }

            .floor-box {
              padding: 20px !important;
            }

            .floor-table th, .floor-table td {
              padding: 8px !important;
              font-size: 14px !important;
            }
          }

          @media (max-width: 480px) {
            .popup-box {
              width: 300px !important;
              padding: 20px !important;
            }

            .popup-input {
              padding: 8px !important;
              font-size: 14px !important;
            }

            .tabs div {
              font-size: 16px !important;
            }
          }
        `}
      </style>
    </motion.div>
  );
}

export default FloorPlans;
