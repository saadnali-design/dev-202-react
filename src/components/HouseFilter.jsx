
import { useDispatch } from "react-redux";
import { setHouseFilter, setSearchTerm } from "../redux/filtersSlice";

export default function HouseFilter() {

    const dispatch = useDispatch();

    return (
        <div className="house-filter">

            <style>{`
                .house-filter {
                    background: white;
                    color: #252525;
                    padding: 25px;
                    margin: 20px 0;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                }

                .house-filter h2 {
                    color: #8b6914;
                    margin-bottom: 20px;
                }

                .filter-controls {
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .filter-controls select,
                .filter-controls input {
                    flex: 1;
                    min-width: 200px;
                    padding: 12px;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    font-size: 15px;
                    outline: none;
                }

                .filter-controls select:focus,
                .filter-controls input:focus {
                    border-color: #8b6914;
                    box-shadow: 0 0 4px rgba(139,105,20,0.3);
                }

                .App.dark .house-filter {
                    background: #222a38;
                    color: white;
                }

                .App.dark .house-filter h2 {
                    color: #e5c76b;
                }

                .App.dark .filter-controls select,
                .App.dark .filter-controls input {
                    background: #151923;
                    color: white;
                    border-color: #414858;
                }

                .App.dark .filter-controls input::placeholder {
                    color: #aaa;
                }

                @media(max-width: 600px) {
                    .filter-controls {
                        flex-direction: column;
                    }

                    .filter-controls select,
                    .filter-controls input {
                        width: 100%;
                    }
                }
            `}</style>

            <h2>Rechercher et filtrer les étudiants</h2>

            <div className="filter-controls">

                <select
                    defaultValue="All"
                    onChange={(e) => dispatch(setHouseFilter(e.target.value))}
                >
                    <option value="All">Toutes les maisons</option>
                    <option value="Gryffondor">Gryffondor</option>
                    <option value="Serpentard">Serpentard</option>
                    <option value="Serdaigle">Serdaigle</option>
                    <option value="Poufsouffle">Poufsouffle</option>
                </select>

                <input
                    type="text"
                    placeholder="🔍 Rechercher un élève..."
                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                />

            </div>
        </div>
    );
}
