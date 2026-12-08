import './App.css';
import logo from './assets/discord-logo-white.png'
import bar from './assets/menu-icon.png' 
import discord from './assets/discord-background.png'

function App() {
  return (
        <>
    <div className="App"></div>
  <div>
<nav> 
<img className="Logo" src={logo} alt="Discord Logo"></img>
<img className="Bar" src={bar} alt="Discord Bar"></img>
</nav>
</div>

<div className="Middle"> 
<h1>IMAGINE A PLACE...</h1>
<p>... where you can belong to a school club, a gaming group, or a worldwide art community. Where just you and a handful of friends can spend time together. A place that makes it easy to talk every day and hang out more often.</p>
<button className= "Mac"> Download for Mac </button>
<button className= "Browser"> Open Discord in your browser</button>
<img className="Discord" src={discord} alt="Discord Background"></img>
</div>
  </>
  );
}

export default App
