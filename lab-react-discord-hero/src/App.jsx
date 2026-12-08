//src/App.jsx
import './App.css';



function App() {
  return (
    <section className="hero">
      <nav className="navbar">
        <div className="logo">
        </div>
        <div className="menu-icon"></div>
      </nav>
      <div className="hero-content">
        <h1>
          Imagine a<br />
          place...
        </h1>
        <p>
          ...where you can belong to a school club,
          a gaming group, or a worldwide art community.
          Where just you and a handful of friends can
          spend time together. A place that makes it
          easy to talk every day and hang out more often.
        </p>
        <div className="hero-buttons">
          <text className="btn btn-download">
            Download for Mac
          </text>
          <text  className="btn btn-browser">
            Open Discord in your browser
          </text>
        </div>
      </div>
      <div className="hero-image">
      </div>
    </section>
  );
}

export default App;
