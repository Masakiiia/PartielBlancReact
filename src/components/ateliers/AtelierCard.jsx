import "./AtelierCard.css"
export default function AtelierCard({titre, categorie, duree, places, description, image, id, onAjouter, indisponible = false}) {
    return (
        <article>
            <div className="atelier-card">
                <img src={image} alt={titre} />
                <h2>{titre}</h2>
                <p>{categorie}</p>
                <p>{duree} minutes</p>
                <p>{places} places restantes</p>
                <p>{description}</p>
                {onAjouter && (
                    <button
                        type="button"
                        disabled={indisponible}
                        onClick={() => onAjouter(id)}
                    >
                        {indisponible ? "Déjà réservé ou sélectionné" : "Ajouter à ma sélection"}
                    </button>
                )}
            </div>
        </article>
    )
}