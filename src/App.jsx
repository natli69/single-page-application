import { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import projectsData from './data/projects.js';

const sections = ['Home', 'About', 'Projects', 'Contact'];
const categories = ['All', 'Web', 'Design', 'Brand'];

function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [projectCategory, setProjectCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    return projectCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === projectCategory);
  }, [projectCategory]);

  const scrollToSection = (section) => {
    setActiveSection(section);
    const target = document.getElementById(section.toLowerCase());
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        sections={sections}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />
      <main>
        <Hero onExplore={() => scrollToSection('Projects')} />
        <About onContact={() => scrollToSection('Contact')} />
        <Projects
          projects={filteredProjects}
          categories={categories}
          activeCategory={projectCategory}
          onCategoryChange={setProjectCategory}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
