import "./App.css";
import discordBackground from "./assets/discord-background.png";
import discordLogo from "./assets/discord-logo-white.png";
import menuIcon from "./assets/menu-icon.png";

function App() {
  return (
    <div className="App">
      <nav className="nav-wrap">
        <img className="logo" src={discordLogo} alt="Discord logo" />
        <img className="menuIcon" src={menuIcon} alt="Burger menu" />
      </nav>
      <main className="main">
        <div className="hero-header">
          <h1>
            IMAGINE A <br />
            PLACE...
          </h1>
          <p>
            ... where you can belong to a school club. a gaming group, or a
            worldwide art community. Where just you and a handful of friends can
            spend time together. A place that makes it easy to talk every day
            and hang out more often.
          </p>
          <a className="btn downloadBtn" href="...">
            Download for Mac
          </a>
          <a className="btn openBtn" href="...">
            Open Discord in your browser
          </a>
          <img
            className="background-image"
            src={discordBackground}
            alt="background image"
          />
        </div>
      </main>
    </div>
  );
}

export default App;
