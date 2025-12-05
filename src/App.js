import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Information from "./Information";
import ServicesData from './ServicesData';
import Footer from './Footer';
import Cnc from './Cnc';
import Contact from './Contact';
import ServicesCard from './ServicesCard';

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Information" element={<Information />} />
        <Route path="/ServicesData" element={<ServicesData />} />
        <Route path="/Cnc" element={<Cnc />} />
         <Route path="/Contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
