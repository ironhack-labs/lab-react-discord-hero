import "./App.css";
import logo from "./assets/logo.png";
import menu from "./assets/menu.png";
import illustration from "./assets/Illustration.png";

function App() {
  return (
    <>
      <div className="App">
        <nav className="navbar">
          <img src={logo} alt="Discord logo" className="logo" />
          <img src={menu} alt="Menu" className="menu" />
        </nav>

        <section className="hero">
          <h1>Imagine a place</h1>
          <p>
            ...where you can belong to a school club, a gaming group, or a
            worldwide art community. Where just you and a handful of friends can
            spend time together. A place that makes it easy to talk every day
            and hang out more often.
          </p>
          <div className="buttons">
            <button className="btn btn-light">Download for Mac</button>
            <button className="btn btn-dark">
              Open Discord in your browser
            </button>
          </div>
        </section>
        <img
          src={illustration}
          alt="Discord characters"
          className="illustration"
        />
      </div>
    </>
  );
}

export default App;
