import {useState, useEffect} from "react";

export default function HomePage({profilActif, profils, selections}) {
    const [reservations, setReservations] = useState([]);
    const personne = profils.find((profil) =>
        profil.id === profilActif
    );
    useEffect(() => {
        fetch("http://localhost:3001/reservations")
            .then(reponse => reponse.json())
            .then(donnees => setReservations(donnees));
    }, []);

    const mesReservations = reservations.filter(r => r.profilId === profilActif);
    const mesSelections = selections.filter(s => s.profilId === profilActif);

    return (
        <main>
            <h1>Accueil</h1>
            <p>Espace : {profilActif}</p>
            {personne ? (
                <section>
                    <h2>Bienvenue {personne.nom}</h2>
                    <p>Rôle : {personne.role}</p>
                    <div className="compteurs">
                        <article>
                            <h3>Mes réservations initiales</h3>
                            <p>{mesReservations.length}</p>
                        </article>
                        <article>
                            <h3>Mes nouvelles sélections</h3>
                            <p>{mesSelections.length}</p>
                        </article>
                    </div>
                </section>
            ) : (
                <p>Chargement du profil...</p>
            )}
        </main>
    )
}