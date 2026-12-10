import {NavLink} from "react-router-dom";
import "./NavBar.css"

export default function NavBar() {
    return (
        <nav aria-label="Navigation principale">
            <ul>
                <li><NavLink className="test" to="/" end>Accueil</NavLink></li>
                <li><NavLink className="test" to="/ateliers">Ateliers</NavLink></li>
                <li><NavLink className="test" to="/reservations">Reservations</NavLink></li>
            </ul>
        </nav>
    )
}