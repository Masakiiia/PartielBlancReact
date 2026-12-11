import AtelierCard from "./AtelierCard.jsx";
import "./AtelierList.css"

export default function AtelierList({ ateliers, onAjouter, idsIndisponibles=[] }) {
    const ids = idsIndisponibles.map(String);
    return (
        <section className="atelier-list" aria-label="Ateliers">
            {ateliers.map((atelier) => (
                <AtelierCard key={atelier.id} {...atelier} onAjouter={onAjouter} indisponible={ids.includes(String(atelier.id))} />
            ))}
        </section>
    );
}