import './App.css';
import discordLogo from './assets/discord-logo-white.png';
import menuIcon from './assets/menu-icon.png';
import discordBg from './assets/discord-background.png';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <img src={discordLogo} alt="Discord Logo" className="logo" />
        <img src={menuIcon} alt="Menu Icon" className="menu-icon" />
      </nav>

      <main className="hero">
        <div className="hero-content">
          <h1>IMAGINE A PLACE...</h1>
          <p>
            ...where you can belong to a school club, a gaming group, or a
            worldwide art community. Where just you and a handful of friends can
            spend time together. A place that makes it easy to talk every day
            and hang out more often.
          </p>

          <div className="button-group">
            <button className="btn btn-light">Download for Mac</button>
            <button className="btn btn-dark">Open Discord in your browser</button>
          </div>
        </div>

        <img
          src={discordBg}
          alt="Discord Characters"
          className="hero-background"
        />
      </main>
    </div>
  );
}

export default App;