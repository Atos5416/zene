import { Link } from "react-router-dom";
import logo from "../../public/img/logo.svg"
import facebook from "../../public/img/Facebook-logo-red.png"

export default function Header(){
    return (
         <header>
        <div className="logo">
            <img src="./img/logo.svg" alt="Zenebazár Logo" title="Zenebazár Logo" />
        </div>
        <nav>
            <div className="logo">
                <img src={logo} alt="Zenebazar" title="ZenebazarLogo" />
            </div>
            <ul>
                <li><Link to="/">ZeneBazár</Link></li>
                <li><Link to="/hangszerek">Hangszerek</Link></li>
                <li><Link to="/zeneszamok">Zeneszámok</Link></li>
                <li><Link to="/magunkrol">Magunkról</Link></li>
            </ul>
        </nav>
        <div className="social">
            <a href="#"><img src={facebook} alt="Facebook" title="Facebook" /></a>
        </div>
    </header>
    )
}