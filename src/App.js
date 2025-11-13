import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Overview from "./pages/Overview";
import Amenities from "./pages/Amenities";
import ProjectSpecifications from "./pages/ProjectSpecifications";
import FloorPlans from "./pages/FloorPlans";
import Location from "./pages/Location";
import Builder from "./pages/Builder";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      {/* SECTION: HOME */}
      <section id="home">
        <Home />
      </section>

      {/* SECTION: OVERVIEW */}
      <section id="overview" style={{ scrollMarginTop: "90px" }}>
        <Overview />
      </section>

      {/* SECTION: AMENITIES */}
      <section id="amenities" style={{ scrollMarginTop: "90px" }}>
        <Amenities />
      </section>

      {/* SECTION: SPECIFICATIONS */}
      <section id="specifications" style={{ scrollMarginTop: "90px" }}>
        <ProjectSpecifications />
      </section>

      {/* SECTION: FLOOR PLANS */}
      <section id="floorplans" style={{ scrollMarginTop: "90px" }}>
        <FloorPlans />
      </section>

      {/* SECTION: LOCATION */}
      <section id="location" style={{ scrollMarginTop: "90px" }}>
        <Location />
      </section>

      {/* SECTION: BUILDER INFO */}
      <section id="builder" style={{ scrollMarginTop: "90px" }}>
        <Builder />
      </section>

      {/* SECTION: CONTACT */}
      <section id="contact" style={{ scrollMarginTop: "90px" }}>
        <Contact />
      </section>
    </>
  );
}

export default App;
