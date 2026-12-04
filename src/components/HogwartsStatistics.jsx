
import { useSelector } from "react-redux";

export default function HogwartsStatistics() {

    const nbinscrit = useSelector(
        state => state.students.students
    ).length;

    const totalpoints = useSelector(
        state => state.students.students.reduce(
            (total, s) => total + s.points, 0
        )
    );

    const maxnote = useSelector(
        state => state.students.students.reduce(
            (max, s) => !max || s.points > max.points ? s : max,
            null
        )
    );

    const students = useSelector(state => state.students.students);

    const elevesmaison = ["Gryffondor", "Serpentard", "Serdaigle", "Poufsouffle"].map(name => ({
        name,
        nb: students.filter(s => s.maison === name).length
    }));

    const classementmaison = elevesmaison.map(m => ({
        name: m.name,
        p: students
            .filter(s => s.maison === m.name)
            .reduce((total, s) => total + s.points, 0)
    })).sort((a, b) => b.p - a.p);

    return (
        <div className="statistics">

            <style>{`
                .statistics {
                    background: white;
                    color: #252525;
                    padding: 25px;
                    margin: 20px 0;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    transition: 0.3s;
                }

                .statistics h2 {
                    text-align: center;
                    color: #8b6914;
                    margin-bottom: 25px;
                }

                .statistics p {
                    padding: 12px;
                    margin: 10px 0;
                    background: #f4f1e9;
                    border-radius: 8px;
                }

                .statistics h3 {
                    color: #8b6914;
                    margin: 25px 0 15px;
                    border-bottom: 2px solid #d6b75b;
                    padding-bottom: 8px;
                }

                .statistics .house-item,
                .statistics .ranking-item {
                    padding: 13px;
                    margin: 8px 0;
                    border-radius: 8px;
                    background: #f4f1e9;
                }

                .statistics .ranking-item {
                    font-weight: 600;
                }

                .App.dark .statistics {
                    background: #222a38;
                    color: white;
                }

                .App.dark .statistics p,
                .App.dark .statistics .house-item,
                .App.dark .statistics .ranking-item {
                    background: #151923;
                    color: white;
                }

                .App.dark .statistics h2,
                .App.dark .statistics h3 {
                    color: #e5c76b;
                }
            `}</style>

            <h2>Statistiques de Poudlard</h2>

            <p>Les élèves inscrits : {nbinscrit}</p>

            <p>Points cumulés : {totalpoints}</p>

            <p>
                Meilleur étudiant :
                {maxnote ? `${maxnote.nom} (${maxnote.points} points)` : "Aucun"}
            </p>

            <h3>Élèves par maison :</h3>

            {elevesmaison.map(m => (
                <div className="house-item" key={m.name}>
                    {m.name} : {m.nb}
                </div>
            ))}

            <h3>Classement des maisons :</h3>

            {classementmaison.map((m, index) => (
                <div className="ranking-item" key={m.name}>
                    {index + 1}. {m.name} : {m.p} points
                </div>
            ))}

        </div>
    );
}
