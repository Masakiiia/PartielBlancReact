import AtelierCard from "../ateliers/AtelierCard.jsx";

export default function ReservationList({reservations}) {
    return (
        <section className="reservation-list" aria-label="Reservations">
            {reservations.map((reservation) => (
                <AtelierCard key={reservation.id} {...reservation} />
            ))}
        </section>
    )
}