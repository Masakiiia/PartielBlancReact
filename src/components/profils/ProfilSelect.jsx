export default function ProfilSelect({ profils, valeur, onChoixChange }) {
    return (
        <div>
            <label htmlFor="profil">Espace affiché</label>
            <select
                id="profil"
                value={valeur}
                onChange={(event) => onChoixChange(event.target.value)}
            >
                {profils.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.nom}
                    </option>
                ))}
            </select>
        </div>
    );
}
