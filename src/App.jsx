// import { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
// import About from "./components/About";
// import Services from "./components/Services";
import Contact from "./components/Contact"; // ✅ missing tha
// import ToolsPanel from "./components/tool";
import "./App.css";
import Footer from "./components/Footer";
import ProjectsSection from "./components/ProjectsSection";

function App() {
 

  return (
    <>
      <Header  />
      <main>
        <Home />
    {/* <About/> */}
        {/* <Services /> */}
        <ProjectsSection />
      {/* <ToolsPanel/> */}
        <Contact /> 
        <Footer/>
      </main>
    </>
  );
}

export default App;
