import AtelierCard from "../ateliers/AtelierCard.jsx";

export default function ReservationList({reservations, ateliers}) {
    return (
        <section className="reservation-list" aria-label="Réservations">
            {reservations.map((reservation) => {
                const atelier = ateliers.find((a) => String(a.id) === String(reservation.atelierId));
                if (!atelier) return null;
                return <AtelierCard key={`${reservation.profilId}-${reservation.atelierId}`} {...atelier} />;
            })}
        </section>
    );
}