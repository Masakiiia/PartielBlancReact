export default function AtelierFilter({ categorie, onCategorieChange }) {
    return (
        <div className="controls">
            <label htmlFor="categorie">Catégorie</label>
            <select
                id="categorie"
                value={categorie}
                onChange={(e) => onCategorieChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="Numérique">Numérique</option>
                <option value="Nature">Nature</option>
                <option value="Création">Création</option>
            </select>
        </div>
    );
}