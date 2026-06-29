import React from "react";
import "./styles/global.css";
import { portfolioData } from "./data/portfolioData";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Experience, Testimonials } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero
          name={portfolioData.name}
          tagline={portfolioData.tagline}
          socials={portfolioData.socials}
        />
        <About
          about={portfolioData.about}
          location={portfolioData.location}
          email={portfolioData.email}
        />
        <Projects projects={portfolioData.projects} />
        <Skills skills={portfolioData.skills} />
        <Experience experience={portfolioData.experience} />
        <Testimonials testimonials={portfolioData.testimonials} />
        <Contact email={portfolioData.email} location={portfolioData.location} />
      </main>
      <Footer name={portfolioData.name} socials={portfolioData.socials} />
    </>
  );
}

export default App;
