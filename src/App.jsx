import { useState } from 'react'
import './App.css'
import Home from './components/Home/Home'
import Photography from './components/Photography/Photography'
import SoundEngineering from './components/SoundEngineering/SoundEngineering'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'photography': return <Photography />
      case 'sound': return <SoundEngineering />
      default: return <Home />
    }
  }

  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-brand">DG</div>
        <div className="nav-links">
          <button 
            onClick={() => setCurrentPage('home')}
            className={currentPage === 'home' ? 'active' : ''}
          >
            About Me
          </button>
          <button 
            onClick={() => setCurrentPage('photography')}
            className={currentPage === 'photography' ? 'active' : ''}
          >
            Photography
          </button>
          <button 
            onClick={() => setCurrentPage('sound')}
            className={currentPage === 'sound' ? 'active' : ''}
          >
            Audio Engineering
          </button>
        </div>
      </nav>
      
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App