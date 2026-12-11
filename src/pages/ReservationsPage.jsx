import ReservationList from "../components/reservations/ReservationList.jsx";
import {useEffect, useState} from "react";

export default function ReservationsPage({profilActif, selections}) {
    const [reservations, setReservations] = useState([]);
    const [ateliers, setAteliers] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/reservations")
            .then(response => response.json())
            .then(data => setReservations(data));

        fetch("http://localhost:3001/ateliers")
            .then(response => response.json())
            .then(data => setAteliers(data));
    }, []);

    const mesReservations = [...reservations, ...selections].filter(
        (reservation) => reservation.profilId === profilActif
    );

    return (
        <main>
            <h1>Mes Réservations</h1>
            <p>Espace : {profilActif}</p>
            <ReservationList reservations={mesReservations} ateliers={ateliers} />
        </main>
    );
}