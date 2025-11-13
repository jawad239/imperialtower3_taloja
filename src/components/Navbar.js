import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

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
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
        >
          <img
            src="/images/sm-hitech-logo.png"
            alt="Logo"
            style={{ height: "45px", width: "auto" }}
          />
        </div>

        {/* Desktop Menu */}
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
            { name: "Overview", id: "overview" },
            { name: "Amenities", id: "amenities" },
            { name: "Specifications", id: "specifications" },
            { name: "Floor Plans", id: "floorplans" },
            { name: "Location", id: "location" },
            { name: "Builder Info", id: "builder" },
            { name: "Contact", id: "contact" },
          ].map((link) => (
            <li key={link.id}>
              <span
                onClick={() => scrollToSection(link.id)}
                style={{
                  color: "#333",
                  fontWeight: "600",
                  fontFamily: "'Poppins', sans-serif",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#b38728")}
                onMouseLeave={(e) => (e.target.style.color = "#333")}
              >
                {link.name}
              </span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: "none", cursor: "pointer" }}
          className="menu-toggle"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Dropdown */}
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
        >
          {[
            { name: "Overview", id: "overview" },
            { name: "Amenities", id: "amenities" },
            { name: "Specifications", id: "specifications" },
            { name: "Floor Plans", id: "floorplans" },
            { name: "Location", id: "location" },
            { name: "Builder Info", id: "builder" },
            { name: "Contact", id: "contact" },
          ].map((link) => (
            <li key={link.id} style={{ margin: "10px 0" }}>
              <span
                onClick={() => scrollToSection(link.id)}
                style={{
                  color: "#333",
                  fontWeight: "600",
                  fontFamily: "'Poppins', sans-serif",
                  cursor: "pointer",
                }}
              >
                {link.name}
              </span>
            </li>
          ))}
        </motion.ul>
      )}

      {/* Responsive CSS */}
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
