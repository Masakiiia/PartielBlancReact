export default function HomePage({profilActif, profils}) {
    const personne = profils.find((profil) =>
        profil.id === profilActif
    );

    return (
        <main>
            <h1>Accueil</h1>
            <p>Espace : {profilActif}</p>
            {personne ? (
                <section>
                    <h2>Bienvenue {personne.nom}</h2>
                    <p>Rôle : {personne.role}</p>
                </section>
            ) : (
                <p>Chargement du profil...</p>
            )}
        </main>
    )
}