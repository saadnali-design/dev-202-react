import { createSlice } from "@reduxjs/toolkit";

const budgetSlice = createSlice({
    name: "budget",
    initialState: {
        budget: []
    },
    reducers: {
        setBudget: (state, action) => {
            state.budget.push(action.payload);
        }
    }
});

export const { setBudget } = budgetSlice.actions;
export default budgetSlice.reducer;