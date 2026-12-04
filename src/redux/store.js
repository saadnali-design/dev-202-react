import { configureStore } from "@reduxjs/toolkit";

import studentsSlice from "./studentsSlice";
import filtersSlice from "./filtersSlice";
import formSlice from "./formSlice";

const store = configureStore({
    reducer: {
        students: studentsSlice,
        filters: filtersSlice,
        form: formSlice
    }
});

export default store;