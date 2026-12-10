import ReservationList from "../components/reservations/ReservationList.jsx";
import {useEffect, useState} from "react";

export default function ReservationsPage({profilActif}) {
    const [reservations, setReservations] = useState([])
    useEffect(() => {
        fetch("http://localhost:3001/reservations")
            .then(response => response.json())
            .then(data => setReservations(data))
    })
    return (
        <main>
            <h1>Mes Reservations</h1>
            <p>Espace : {profilActif}</p>
            <section>
                <ReservationList reservations={reservations} setReservations={setReservations} />
            </section>
        </main>
    )
}