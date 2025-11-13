import { motion } from "framer-motion";

function ProjectSpecifications() {
  const specs = [
    {
      title: "Flooring",
      items: [
        "32”×32” Vitrified in Living, Bedroom & Kitchen",
        "Anti-skid flooring in Toilet & Bath",
      ],
      icon: "🧱",
    },
    {
      title: "Kitchen",
      items: [
        "Granite kitchen platform with stainless sink",
        "Designer glazed tiles upto beam height",
        "Provision for water purifier point",
      ],
      icon: "🍽️",
    },
    {
      title: "Door & Windows",
      items: [
        "Decorative laminated main door",
        "Decorative laminated internal doors with wooden frame",
        "Powder-coated aluminum sliding windows",
      ],
      icon: "🚪",
    },
    {
      title: "Electrification",
      items: [
        "Concealed copper wiring of polycab or Anchor make with MCBs",
        "Adequate electrical points in all rooms",
        "ISI modular switches of premium make",
      ],
      icon: "💡",
    },
    {
      title: "Walls & Paints",
      items: [
        "Gypsum finished internal walls",
        "Plastic paint (Tractor) for internal walls",
        "Asian Apex paint for external walls or equivalent",
      ],
      icon: "🎨",
    },
    {
      title: "Bath & W.C.",
      items: [
        "Designer glazed tiles upto beam bottom level",
        "Branded sanitary wares of reputed make",
        "Premium quality C.P. fittings",
        "Provision for exhaust fan & geyser point",
      ],
      icon: "🚿",
    },
    {
      title: "Water Tank",
      items: [
        "Underground & overhead water tank with adequate storage capacity",
      ],
      icon: "🚰",
    },
    {
      title: "Terrace",
      items: [
        "Special brickbat water proofing treatment",
        "China chips flooring on top floor",
      ],
      icon: "🏗️",
    },
    {
      title: "Lift",
      items: ["2 High-speed elevators with power backup"],
      icon: "🛗",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      style={{ backgroundColor: "#f8f4e3", paddingBottom: "80px" }}
    >
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          textAlign: "center",
          paddingTop: "1px",
          paddingBottom: "40px",
        }}
      >
        <h1
          style={{
            color: "#b38728",
            fontSize: "36px",
            fontWeight: "700",
          }}
        >
          Project Specifications
        </h1>
        <p
          style={{
            maxWidth: "700px",
            margin: "10px auto",
            fontSize: "18px",
            color: "#444",
            lineHeight: "1.8",
            fontStyle: "italic",
          }}
        >
          Homes that Reflect Everlasting Radiance — built with attention to every
          detail and designed to provide enduring beauty, strength, and luxury.
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="spec-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        {specs.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.4 + index * 0.1,
            }}
            whileHover={{ scale: 1.05 }}
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "25px",
            }}
          >
            <h3
              style={{
                color: "#b38728",
                marginBottom: "10px",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span style={{ fontSize: "22px" }}>{item.icon}</span>
              {item.title}
            </h3>
            <ul style={{ listStyleType: "disc", paddingLeft: "25px" }}>
              {item.items.map((point, i) => (
                <li
                  key={i}
                  style={{
                    color: "#555",
                    fontSize: "16px",
                    lineHeight: "1.7",
                    marginBottom: "5px",
                  }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      {/* RESPONSIVE CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .spec-grid {
              padding: 0 10px;
              gap: 18px;
            }
            h1 {
              font-size: 28px !important;
            }
            p {
              font-size: 16px !important;
            }
          }

          @media (max-width: 480px) {
            .spec-grid div {
              padding: 18px !important;
            }
            .spec-grid h3 {
              font-size: 18px !important;
            }
            .spec-grid li {
              font-size: 15px !important;
            }
          }
        `}
      </style>
    </motion.div>
  );
}

export default ProjectSpecifications;
