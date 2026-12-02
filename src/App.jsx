import React from "react";
import Footer from "./components/Footer/Footer";
import SabiCashHome from "./sabiride/SabiCashHome.jsx";
import "./sabiride/sr.css";
import "./sabiride/sr-extra.css";

/** Public home page in the Sabi Ride design. `.sr` scopes the design styles to this page. */
const App = () => {
	return (
		<>
			<div className="sr">
				<SabiCashHome />
			</div>
			<Footer />
		</>
	);
};

export default App;
