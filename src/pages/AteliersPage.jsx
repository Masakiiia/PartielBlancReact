import AtelierList from "../components/ateliers/AtelierList.jsx";
import {useEffect, useState} from "react";
import AtelierFilter from "../components/ateliers/AtelierFilter.jsx";
import "./AteliersPage.css"

export default function AteliersPage({profilActif, selections, onAjouter}) {
    const [ateliers, setAteliers] = useState([]);
    const [categories, setCategories] = useState("Toutes");
    const [recherche, setRecherche] = useState("");
    const [reservationsInitiales, setReservationsInitiales] = useState([]);
    const [erreur , setErreur] = useState("");
    const visibles = ateliers.filter((a) =>
        (categories === "Toutes" || a.categorie === categories) &&
        a.titre.toLowerCase().includes(recherche.toLowerCase().trim())
    );
    const total = visibles.reduce(
        (somme, ateliers) => somme + ateliers.duree, 0
    );
    useEffect(() => {
        fetch("http://localhost:3001/ateliers")
            .then(response => {
                if(!response.ok) throw new Error("Erreur HTTP " + response.status)
                return response.json();
            })
            .then(data => setAteliers(data))
            .catch(() => setErreur("Impossible de charger les ateliers."));
        fetch("http://localhost:3001/reservations")
            .then(reponse => reponse.json())
            .then(donnees => setReservationsInitiales(donnees));
    }, [])

    const idsIndisponibles = [
        ...reservationsInitiales
            .filter(r => r.profilId === profilActif)
            .map(r => r.atelierId),
        ...selections
            .filter(s => s.profilId === profilActif)
            .map(s => s.atelierId)
    ];
    return (
        <main>
            <p>Espace : {profilActif}</p>
            <section className="atelier">
                <h1>Ateliers</h1>
                <AtelierFilter categorie={categories} onCategorieChange={setCategories} />
                <label htmlFor="recherche">Rechercher un atelier</label>
                <input
                    id="recherche"
                    type="search"
                    value={recherche}
                    onChange={event => setRecherche(event.target.value)}
                />
                <button type="button" onClick={() => {
                    setRecherche("");
                    setCategories("Toutes");
                }}>
                    Réinitialiser
                </button>
                <p>{visibles.length} atelier(s), total : {total} minutes</p>
                {visibles.length === 0 && <p>Aucun atelier trouvé.</p>}
                <AtelierList ateliers={visibles} setAteliers={setAteliers} onAjouter={onAjouter} idsIndisponibles={idsIndisponibles} />
                {erreur && <p role="alert">{erreur}</p>}
            </section>
        </main>
    )
}