import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/specifications" element={<ProjectSpecifications />} />
        <Route path="/floor-plans" element={<FloorPlans />} />
        <Route path="/location" element={<Location />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
