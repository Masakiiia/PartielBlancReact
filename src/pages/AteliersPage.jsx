import AtelierList from "../components/ateliers/AtelierList.jsx";
import {useEffect, useState} from "react";

export default function AteliersPage({profilActif}) {
    const [ateliers, setAteliers] = useState([]);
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
                <AtelierList ateliers={ateliers} setAteliers={setAteliers} />
            </section>
        </main>
    )
}