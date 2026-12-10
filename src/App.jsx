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
    useEffect(() => {
        fetch("http://localhost:3001/profils")
            .then(response => response.json())
            .then(data => setProfils(data))
    }, [])
  return (
    <>
      <Header profilActif={profilActif} setProfilActif={setProfilActif} />
        <ProfilSelect
            profils={profils}
            valeur={profilActif}
            onChoixChange={setProfilActif}
        />
      <Routes>
        <Route path="/" element={<HomePage profilActif={profilActif} profils={profils} />} />
        <Route path="/ateliers" element={<AteliersPage profilActif={profilActif} />} />
        <Route path="/reservations" element={<ReservationsPage profilActif={profilActif} />} />
      </Routes>
    </>
  );
}
