import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import AITwin from "./pages/AITwin.jsx";
import SimulationLab from "./pages/SimulationLab.jsx";
import Projects from "./pages/Projects.jsx";
import ProofOfWork from "./pages/ProofOfWork.jsx";
import Contact from "./pages/Contact.jsx";

const links = [
  ["/", "Home"], ["/ai-twin", "AI Twin"], ["/simulation", "Simulation Lab"],
  ["/projects", "Projects"], ["/proof", "Proof of Work"], ["/contact", "Contact"],
];

export default function App() {
  return (
    <>
      <nav className="nav">
        <span className="logo">LOGA<span>.EXE</span></span>
        <div className="links">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
          ))}
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai-twin" element={<AITwin />} />
          <Route path="/simulation" element={<SimulationLab />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/proof" element={<ProofOfWork />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} LOGA.EXE · Bengaluru</footer>
    </>
  );
}
