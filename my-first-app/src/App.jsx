import './App.css'
import discordLogo from "./assets/discord-logo-white.png";
import menuLogo from "./assets/menu-icon.png";
import backgroundImage from "./assets/discord-background.png"

// src/App.jsx
function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <img className="discordImage" src={discordLogo} alt="Discord white logo" />
        <img className="menuLogo" src={menuLogo} alt="Menu logo" />
      </nav>

      <section>
        <h1>IMAGINE A<br /> PLACE...</h1>
        <h2>...where you can belong to a school club, a gaming group, or a worldwide art community. Where just you and a handful of friends can spend time together. A place that makes it easy to talk every day and hang out more often.</h2>
      </section>
      
      <div className="buttons">
        <button className="mac-button">Download for Mac</button>
        <button className="discord-button">Open Discord in your browser</button>
      </div>
       
      <div className="bigImage">
        <img src={backgroundImage} alt="background image" />
      </div>
     
    </div>
  );
}

export default App;
