import AtelierList from "../components/ateliers/AtelierList.jsx";
import {useEffect, useState} from "react";
import AtelierFilter from "../components/ateliers/AtelierFilter.jsx";

export default function AteliersPage({profilActif}) {
    const [ateliers, setAteliers] = useState([]);
    const [categories, setCategories] = useState("Toutes");
    const visibles = ateliers.filter((a) =>
        categories === "Toutes" || a.categorie === categories
    );
    const total = visibles.reduce(
        (somme, ateliers) => somme + ateliers.duree, 0
    );
    useEffect(() => {
        fetch("http://localhost:3001/ateliers")
            .then(response => response.json())
            .then(data => setAteliers(data))
    }, [])
    return (
        <main>
            <p>Espace : {profilActif}</p>
            <section>
                <h1>Ateliers</h1>
                <AtelierFilter categorie={categories} onCategorieChange={setCategories} />
                <p>{visibles.length} atelier(s), total : {total} minutes</p>
                <AtelierList ateliers={visibles} setAteliers={setAteliers} />
            </section>
        </main>
    )
}