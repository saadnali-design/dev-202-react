
import {
    deleteStudent,
    addPoints,
    removePoints
} from "../redux/studentsSlice";

import { useDispatch } from "react-redux";

export default function StudentCard(props) {

    const dispatch = useDispatch();

    return (
        <div className="student-card">

            <style>{`
                .student-card {
                    background: white;
                    color: #252525;
                    padding: 22px;
                    border-radius: 12px;
                    border-left: 5px solid #8b6914;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    transition: 0.3s ease;
                }

                .student-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 7px 18px rgba(0,0,0,0.15);
                }

                .student-card h3 {
                    color: #8b6914;
                    font-size: 21px;
                    margin-bottom: 15px;
                }

                .student-card p {
                    margin: 10px 0;
                    padding: 8px;
                    background: #f4f1e9;
                    border-radius: 6px;
                }

                .student-card button {
                    padding: 9px 13px;
                    margin: 5px 4px 0 0;
                    border: none;
                    border-radius: 6px;
                    color: white;
                    cursor: pointer;
                    font-weight: bold;
                    transition: 0.2s;
                }

                .student-card button:hover {
                    opacity: 0.8;
                    transform: scale(1.04);
                }

                .student-card .btn-add {
                    background: #198754;
                }

                .student-card .btn-remove {
                    background: #dc3545;
                }

                .student-card .btn-delete {
                    background: #b02a37;
                }

                .student-card .btn-edit {
                    background: #0d6efd;
                }

                /* DARK MODE */
                .App.dark .student-card {
                    background: #222a38;
                    color: white;
                    border-left-color: #e5c76b;
                }

                .App.dark .student-card h3 {
                    color: #e5c76b;
                }

                .App.dark .student-card p {
                    background: #151923;
                    color: white;
                }

                @media(max-width: 500px) {
                    .student-card button {
                        width: 100%;
                        margin: 5px 0;
                    }
                }
            `}</style>

            <h3>{props.student.nom}</h3>

            <p>Maison : {props.student.maison}</p>

            <p>Année : {props.student.annee}</p>

            <p>Points : {props.student.points}</p>

            <button
                className="btn-add"
                onClick={() => dispatch(addPoints(props.student.id))}
            >
                +10 Points
            </button>

            <button
                className="btn-remove"
                onClick={() => dispatch(removePoints(props.student.id))}
            >
                -10 Points
            </button>

            <button
                className="btn-delete"
                onClick={() => dispatch(deleteStudent(props.student.id))}
            >
                Supprimer
            </button>

            <button
                className="btn-edit"
                onClick={() => props.modifier(props.student)}
            >
                Modifier
            </button>

        </div>
    );
}
