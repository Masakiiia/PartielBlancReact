import AtelierCard from "./AtelierCard.jsx";
import "./AtelierList.css"

export default function AtelierList({ ateliers }) {
    return (
        <section className="atelier-list" aria-label="Ateliers">
            {ateliers.map((atelier) => (
                <AtelierCard key={atelier.id} {...atelier} />
            ))}
        </section>
    );
}