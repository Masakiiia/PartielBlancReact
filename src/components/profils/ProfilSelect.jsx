export default function ProfilSelect({ profils, valeur, onChoixChange }) {
    return (
        <div>
            <label htmlFor="profil">Espace affiché</label>
            <select
                id="profil"
                value={valeur}
                onChange={(event) => onChoixChange(event.target.value)}
            >
                {profils.map((profil) => (
                    <option key={profil.id} value={profil.id}>
                        {profil.nom}
                    </option>
                ))}
            </select>
        </div>
    );
}
