import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    id: null,
    nom: "",
    maison: "Gryffondor",
    annee: 1,
    points:0,
    errors: {}
};

const formSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        updateFormField: (state, action) => {
            const { field, value } = action.payload;
            state[field] = value;
        },

        setFormErrors: (state, action) => {
            state.errors = action.payload;
        },

        resetForm: () => initialState
    }
});

export const {
    updateFormField,
    setFormErrors,
    resetForm
} = formSlice.actions;

export default formSlice.reducer;