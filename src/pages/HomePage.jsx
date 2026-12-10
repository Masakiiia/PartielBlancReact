export default function HomePage({profilActif, profils}) {
    const profilsVisibles = profils.filter((profil) =>
        profil.nom === profilActif
    );

    return (
        <main>
            <h1>Accueil</h1>
            <p>Espace : {profilActif}</p>
            <section>
                <p>{profilsVisibles.length}</p>
            </section>
        </main>
    )
}