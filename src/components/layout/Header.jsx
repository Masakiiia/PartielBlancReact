import NavBar from "./NavBar.jsx";
import "./Header.css"
import ProfilSelect from "../profils/ProfilSelect.jsx";
export default function Header({profils, profilActif, setProfilActif}) {
    return (
        <header>
            <h1>LUMEN — Ateliers & découvertes</h1>
            <NavBar />
            <ProfilSelect
                profils={profils}
                valeur={profilActif}
                onChoixChange={setProfilActif}
            />
        </header>
    )
}