
import { useDispatch, useSelector } from "react-redux";

import {
    updateFormField,
    setFormErrors,
    resetForm
} from "../redux/formSlice";

import {
    addStudent,
    updateStudent
} from "../redux/studentsSlice";

export default function StudentForm() {

    const dispatch = useDispatch();

    const { id, nom, maison, annee,points, errors } =
        useSelector(state => state.form);

    function changer(e, field) {
        dispatch(updateFormField({
            field: field,
            value: e.target.value
        }));
    }

    function formulaire(e) {
        e.preventDefault();

        let erreurs = {};

        if (nom.trim() === "") {
            erreurs.nom = "Le nom est obligatoire";
        }

        if (Object.keys(erreurs).length > 0) {
            dispatch(setFormErrors(erreurs));
            return;
        }

        const student = {
            id: id === null ? Date.now() : id,
            nom: nom,
            maison: maison,
            annee: Number(annee),
            points: Number(points)

        };

        if (id === null) {
            dispatch(addStudent(student));
        } else {
            dispatch(updateStudent(student));
        }

        dispatch(resetForm());
    }

    return (
        <div className="student-form">

            <style>{`
                .student-form {
                    background: white;
                    color: #252525;
                    padding: 25px;
                    margin: 20px 0;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    transition: 0.3s;
                }

                .student-form h2 {
                    color: #8b6914;
                    margin-bottom: 20px;
                    text-align: center;
                }

                .student-form form {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }

                .student-form input,
                .student-form select {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    font-size: 15px;
                    outline: none;
                }

                .student-form input:focus,
                .student-form select:focus {
                    border-color: #8b6914;
                    box-shadow: 0 0 4px rgba(139,105,20,0.3);
                }

                .student-form .error {
                    color: #dc3545;
                    font-size: 14px;
                    margin-top: 5px;
                }

                .student-form .form-buttons {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .student-form button {
                    padding: 11px 20px;
                    border: none;
                    border-radius: 7px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: 0.2s;
                }

                .student-form button:hover {
                    opacity: 0.85;
                    transform: translateY(-2px);
                }

                .student-form .btn-submit {
                    background: #8b6914;
                    color: white;
                }

                .student-form .btn-cancel {
                    background: #6c757d;
                    color: white;
                }

                /* DARK MODE */
                .App.dark .student-form {
                    background: #222a38;
                    color: white;
                }

                .App.dark .student-form h2 {
                    color: #e5c76b;
                }

                .App.dark .student-form input,
                .App.dark .student-form select {
                    background: #151923;
                    color: white;
                    border-color: #414858;
                }

                .App.dark .student-form input::placeholder {
                    color: #aaa;
                }

                @media(max-width: 500px) {
                    .student-form .form-buttons {
                        flex-direction: column;
                    }

                    .student-form button {
                        width: 100%;
                    }
                }
            `}</style>

            <h2>
                {id === null ? "Ajouter un étudiant" : "Modifier un étudiant"}
            </h2>

            <form onSubmit={formulaire}>

                <div>
                    <input
                        type="text"
                        placeholder="Nom complet"
                        value={nom}
                        onChange={(e) => changer(e, "nom")}
                    />

                    {errors.nom && (
                        <p className="error">{errors.nom}</p>
                    )}
                </div>

                <div>
                    <select
                        value={maison}
                        onChange={(e) => changer(e, "maison")}
                    >
                        <option value="Gryffondor">Gryffondor</option>
                        <option value="Serpentard">Serpentard</option>
                        <option value="Serdaigle">Serdaigle</option>
                        <option value="Poufsouffle">Poufsouffle</option>
                    </select>
                </div>

                <div>
                    <select
                        value={annee}
                        onChange={(e) =>
                            dispatch(updateFormField({
                                field: "annee",
                                value: Number(e.target.value)
                            }))
                        }
                    >
                        {[1, 2, 3, 4, 5, 6].map(e => (
                            <option key={e} value={e}>
                                {e} année
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-buttons">
                    <button type="submit" className="btn-submit">
                        {id === null ? "Ajouter étudiant" : "Modifier étudiant"}
                    </button>

                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => dispatch(resetForm())}
                    >
                        Annuler
                    </button>
                </div>

            </form>
        </div>
    );
}
