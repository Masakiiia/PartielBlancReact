import './App.css'
import {Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import AteliersPage from "./pages/AteliersPage.jsx";
import ReservationsPage from "./pages/ReservationsPage.jsx";
import Header from "./components/layout/Header.jsx";
import {useEffect, useState} from "react";
import ProfilSelect from "./components/profils/ProfilSelect.jsx";

export default function App() {
    const [profilActif, setProfilActif] = useState("lea");
    const [profils, setProfils] = useState([]);
    const [selections, setSelections] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/profils")
            .then(response => response.json())
            .then(data => setProfils(data))
    }, [])

    function ajouterAtelier(atelierId) {
        setSelections(anciennes => {
            const dejaAjoute = anciennes.some(selection =>
                selection.profilId === profilActif &&
                selection.atelierId === atelierId
            );
            if (dejaAjoute) return anciennes;

            return [...anciennes, { profilId: profilActif, atelierId }];
        });
    }

  return (
    <>
      <Header profilActif={profilActif} setProfilActif={setProfilActif} />
        <ProfilSelect
            profils={profils}
            valeur={profilActif}
            onChoixChange={setProfilActif}
        />
      <Routes>
        <Route path="/" element={<HomePage profilActif={profilActif} profils={profils} selections={selections} />} />
        <Route path="/ateliers" element={<AteliersPage profilActif={profilActif} selections={selections} onAjouter={ajouterAtelier} />} />
        <Route path="/reservations" element={<ReservationsPage profilActif={profilActif} selections={selections} />} />
      </Routes>
    </>
  );
}
