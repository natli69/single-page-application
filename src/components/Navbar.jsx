function Navbar({ sections, activeSection, onSelectSection }) {
  const handleNav = (section) => {
    onSelectSection(section);
    const target = document.getElementById(section.toLowerCase());
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">Portfolio</div>
        <nav>
          {sections.map((section) => (
            <button
              key={section}
              className={activeSection === section ? 'nav-button active' : 'nav-button'}
              type="button"
              onClick={() => handleNav(section)}
            >
              {section}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
