
import './App.css';

import discordLogo from './assets/discord-wordmark.png';
import menuIcon from './assets/Menu-icon.png';
import heroImage from './assets/hero-illustration.png';

function App() {
  return (
    <div className="App">

      
      <nav className="navbar">

        <img
          src={discordLogo}
          alt="Discord Logo"
          className="discordLogo"
        />

        <div className="Menu">
          <img src={menuIcon} alt="Menu" />
        </div>

      </nav>

      
      <section className="mainSection">

        <div className="mainContent">

          <h1>
            IMAGINE A<br />
            PLACE...
          </h1>

          <p>
            ...where you can belong to a school club,
            a gaming group, or a worldwide art community.
            Where just you and a handful of friends can
            spend time together.
          </p>

          <div className="Button">
            <button>Download for Mac</button>
            <button>Open Discord in your Browser</button>
          </div>

        </div>

        
        <img
          src={heroImage}
          alt="Discord Characters"
          className="heroImage"
        />

      </section>

    </div>
  );
}

export default App;
