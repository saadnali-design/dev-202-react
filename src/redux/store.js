import { configureStore } from '@reduxjs/toolkit';

import budgetSlice from './budgetSlice';
import expenseSlice from './expenseSlice';

const store = configureStore({
    reducer: {
        budgetstate: budgetSlice,
        expensestate: expenseSlice
    }
});

export default store;