
import { createSlice } from "@reduxjs/toolkit";

const studentsSlice = createSlice({
    name: "students",

    initialState: {
        students: [
            { id: 1, nom: "saad nali", maison: "Gryffondor", annee: 1, points: 10 },
            { id: 2, nom: "zaid khamlishi", maison: "Serpentard", annee: 6, points: 100 },
            { id: 3, nom: "omar gazi", maison: "Serdaigle", annee: 2, points: 30 },
            { id: 4, nom: "amina ouhabi", maison: "Poufsouffle", annee: 5, points: 60 },
        ]
    },

    reducers: {

        
        addStudent: (state, action) => {
            state.students.push(action.payload);
        },

        
        deleteStudent: (state, action) => {
            state.students = state.students.filter(
                (s) => s.id !== action.payload
            );
        },

        
        updateStudent: (state, action) => {
            state.students = state.students.map((s) =>
                s.id === action.payload.id
                    ? action.payload
                    : s
            );
        },

        
        addPoints: (state, action) => {
            state.students = state.students.map((s) =>
                s.id === action.payload
                    ? { ...s, points: s.points + 10 }
                    : s
            );
        },

        
        removePoints: (state, action) => {
            state.students = state.students.map((s) =>
                s.id === action.payload
                    ? { ...s, points: s.points - 10 }
                    : s
            );
        }
    }
});

export const {
    addStudent,
    deleteStudent,
    updateStudent,
    addPoints,
    removePoints
} = studentsSlice.actions;

export default studentsSlice.reducer;
