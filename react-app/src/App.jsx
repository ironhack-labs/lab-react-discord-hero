import './App.css';
import logo from './assets/discord-logo-white.png';
import menuIcon from './assets/menu-icon.png';

function App() {
  return (
    <div className="App">
      <nav>
        <img className="logo" src={logo} alt="Discord logo" />
        <img className="menu" src={menuIcon} alt="Menu" />
      </nav>

      <main>
        <h1>IMAGINE A PLACE...</h1>
        <p>
          ...where you can belong to a school club, a gaming group, or a
          worldwide art community. Where just you and a handful of friends
          can spend time together. A place that makes it easy to talk every
          day and hang out more often.
        </p>
        <button className="btn-white">Download for Mac</button>
        <button className="btn-dark">Open Discord in your browser</button>
      </main>
    </div>
  );
}

export default App;