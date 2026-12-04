import { useState } from "react";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import HouseFilter from "./components/HouseFilter";
import HogwartsStatistics from "./components/HogwartsStatistics";

export default function App() {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className={darkMode ? "App dark" : "App light"}>

            <button
                className="theme-button"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            <h1>Gestion des étudiants - Hogwarts</h1>

            <a href="#statistics">Voir les statistiques</a>

            <StudentForm />
            <HouseFilter />
            <StudentList />

            <div id="statistics">
                <HogwartsStatistics />
            </div>

        </div>
    );
}