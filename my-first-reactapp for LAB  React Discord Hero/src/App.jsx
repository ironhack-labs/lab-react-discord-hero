import "./App.css";
import logo from "./assets/discord-logo-white.png";
import hamburg from "./assets/menu-icon.png";
import image from "./assets/discord-background.png";

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <img src={logo} className="discord-logo" alt="discordlogo" />
        <img src={hamburg} className="hamburg-icon" alt="hamburger" />
      </nav>
      <h1 className="headertitle">Imagine a place... </h1>
      <p className="subtitle">
        ...where you can belong to a school club, a gaming group, or a worldwide
        art community. Where just you and a handful of friends can spend time
        together. A place that makes it easy to talk every day and hang out more
        often.
      </p>

      <div className="buttons">
        <button className="btn-download"> Download for Mac </button>
        <button className="btn-browser"> Open Discord in your Browser </button>
      </div>

      <div className="discord-image-container">
        <img src={image} className="discord-image" />
      </div>
    </div>
  );
}

export default App;
