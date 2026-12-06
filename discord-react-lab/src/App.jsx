import './App.css';
import discordLogo from "./assets/discord-logo-white.png";
import menuThingy from "./assets/menu-icon.png";
import promoArt from "./assets/discord-background.png";

function App
() 
{
	return (

		<div className="page">
			<nav className="navbar">
				<img src={discordLogo} alt="Discord logo" className="discordLogo" />
				<img src={menuThingy} alt="Menu icon" className="menuIcon" />
			</nav>

			<section className="hero">
				<h1>IMAGINE A PLACE...</h1>

				<p>
					...where you can belong to a school club, a gaming group or a
					worldwide art community. Where just you and a handful of
					friends can spend time together. A place that makes it easy to
					talk every day and hang out more often.
				</p>

				<div className="buttons">
					<button className="button download-button">Download for Mac</button>
					<button className="button browser-session-button">Open Discord in your browser</button>
				</div>
			</section>

			<div className="footer">
				<img src={promoArt} alt="Discord promo art with some guys hanging about" className="promoArt" />
			</div>
		</div>
	);
}

export default App;
