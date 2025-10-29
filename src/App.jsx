import './App.css'

function App() {
  return (
    <div className="portfolio">
      <header className="hero">
        <h1>David Smith</h1>
        <p>Web Developer</p>
      </header>
      
      <section className="about">
        <h2>About</h2>
        <p>I'm a passionate web developer with experience in modern technologies.</p>
      </section>
      
      <section className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          <div className="project">
            <h3>Project 1</h3>
            <p>Description of your first project</p>
          </div>
          <div className="project">
            <h3>Project 2</h3>
            <p>Description of your second project</p>
          </div>
        </div>
      </section>
      
      <section className="contact">
        <h2>Contact</h2>
        <p>Email: david@example.com</p>
        <p>GitHub: github.com/david</p>
      </section>
    </div>
  )
}

export default App