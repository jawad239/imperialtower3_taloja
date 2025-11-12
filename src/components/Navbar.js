import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react"; // for hamburger icon (install lucide-react if not yet)

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        backgroundColor: "#f8f4e3",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        padding: "10px 30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* 🔹 Logo Section */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <img
            src="/images/sm-hitech-logo.png" // <- change this to your actual logo path
            alt="Logo"
            style={{ height: "45px", width: "auto" }}
          />
        </Link>

        {/* 🔹 Desktop Menu */}
        <ul
          style={{
            display: "flex",
            gap: "25px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="navbar-links"
        >
          {[
            { name: "Overview", path: "/overview" },
            { name: "Amenities", path: "/amenities" },
            { name: "Specifications", path: "/specifications" },
            { name: "Floor Plans", path: "/floor-plans" },
            { name: "Location", path: "/location" },
            { name: "Builder Info", path: "/builder" },
            { name: "Contact", path: "/contact" },
          ].map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                style={{
                  color: "#333",
                  fontWeight: "600",
                  fontFamily: "'Poppins', sans-serif",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#b38728")}
                onMouseLeave={(e) => (e.target.style.color = "#333")}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* 🔹 Mobile Menu Toggle */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: "none", cursor: "pointer" }}
          className="menu-toggle"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* 🔹 Mobile Dropdown Menu */}
      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            listStyle: "none",
            padding: "15px 0",
            margin: 0,
            backgroundColor: "#f8f4e3",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
          className="mobile-menu"
        >
          {[
            { name: "Overview", path: "/overview" },
            { name: "Amenities", path: "/amenities" },
            { name: "Specifications", path: "/specifications" },
            { name: "Floor Plans", path: "/floor-plans" },
            { name: "Location", path: "/location" },
            { name: "Builder Info", path: "/builder" },
            { name: "Contact", path: "/contact" },
          ].map((link) => (
            <li key={link.path} style={{ margin: "10px 0" }}>
              <Link
                to={link.path}
                style={{
                  color: "#333",
                  fontWeight: "600",
                  textDecoration: "none",
                  fontFamily: "'Poppins', sans-serif",
                }}
                onClick={() => setIsOpen(false)}

              >
                {link.name}
              </Link>
            </li>
          ))}
        </motion.ul>
      )}

      {/* 🔹 Responsive CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .navbar-links {
              display: none;
            }
            .menu-toggle {
              display: block;
            }
          }
        `}
      </style>
    </motion.nav>
  );
}

export default Navbar;
