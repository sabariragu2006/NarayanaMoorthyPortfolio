import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import SkillsPage from "./Components/SkillsPage";
import ProjectsPage from "./Components/ProjectsPage";
import ExperiencePage from "./Components/ExperiencePage";
import ContactPage from "./Components/ContactPage";


// Temporary placeholder until each page is built
function ComingSoon({ title }) {
  return (
    <main
      style={{
        minHeight: "calc(100vh - 72px)",
        display: "grid",
        placeItems: "center",
        background: "#0f0d24",
        color: "#f3f1ff",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <h1 style={{ fontWeight: 800 }}>{title}</h1>
        <p style={{ color: "#a9a6c9" }}>This page is coming soon.</p>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage/>} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage/>} />
      </Routes>
    </>
  );
}

export default App;