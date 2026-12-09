import './App.css';
import discordLogo from './assets/discord-logo-white.png';
import menuIcon from './assets/menu-icon.png';
import discordBackground from './assets/discord-background.png';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <img src={discordLogo} alt="Discord logo" className="discordLogo" />
        <img src={menuIcon} alt="Menu icon" className="menuIcon" />
      </nav>

      <div className="hero-content">
        <h1>
          IMAGINE A <br /> PLACE...
        </h1>
        <p>
          ...where you can belong to a school club, a gaming group, or a
          worldwide art community. Where just you and a handful of friends can
          spend time together. A place that makes it easy to talk every day and
          hang out more often.
        </p>

        <div className="buttons">
          <button className="whiteButton">Download for Mac</button>
          <button className="blackButton">Open Discord in your browser</button>
        </div>
      </div>

      <img
        src={discordBackground}
        alt="Discord characters"
        className="heroBackground"
      />
    </div>
  );
}

export default App;
