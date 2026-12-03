import logo from "../assets/discord-logo-white.png"
import hamburger from "../assets/menu-icon.png"
import background from "../assets/discord-background.png"
export default function Hero() {

  return (
    <>
        <nav className="navbar">
            <img src={logo} alt="logo" />
            <img src={hamburger} alt="hamburger" />
        </nav>
        <main className="heroSection">
            <h1>Imagine a <br />place...</h1>
            <p>...where you can belong to a school club, a gaming group, or a worldwide art community. Where just you and a handful of friends can spend time together. A place that makes it easy to talk everyday and hang out more often.</p>
            <button>Download for Mac</button>
            <button>Open Discord in your browser</button>
            <img src={background} alt="background Image"  className="heroImage"/>

        </main>


    </>
     
  )
}

