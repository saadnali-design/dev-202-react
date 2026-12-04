
import { useSelector, useDispatch } from "react-redux";
import StudentCard from "./StudentCard";
import { updateFormField } from "../redux/formSlice";

export default function StudentList() {

    const dispatch = useDispatch();

    const students = useSelector(state => state.students.students);
    const maison = useSelector(state => state.filters.selectedHouse);
    const snom = useSelector(state => state.filters.searchTerm);

    // Recherche et filtrage
    const nvstudents = students
        .filter(s =>
            snom === "" ||
            s.nom.toLowerCase().includes(snom.toLowerCase())
        )
        .filter(s =>
            maison === "All" || s.maison === maison
        );

    // Modifier un étudiant
    function modifier(obj) {

        dispatch(updateFormField({
            field: "id",
            value: obj.id
        }));

        dispatch(updateFormField({
            field: "nom",
            value: obj.nom
        }));

        dispatch(updateFormField({
            field: "maison",
            value: obj.maison
        }));

        dispatch(updateFormField({
            field: "annee",
            value: obj.annee
        }));

        dispatch(updateFormField({
            field: "points",
            value: obj.points
        }));
    }

    return (
        <div>

            <h2>Liste des étudiants</h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "flex-start",
                gap: "25px",
                margin: "25px",
                padding: "20px"
            }}>

                {nvstudents.length === 0 ? (

                    <p>Aucun étudiant trouvé.</p>

                ) : (

                    nvstudents.map(s => (
                        <StudentCard
                            key={s.id}
                            student={s}
                            modifier={modifier}
                        />
                    ))

                )}

            </div>

        </div>
    );
}
