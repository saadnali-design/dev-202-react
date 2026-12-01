import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addExpense } from '../redux/expenseSlice';

function ExpenseForm() {

    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');

    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === '' || amount === '' || Number(amount) <= 0) {
            return;
        }

        const newExpense = {
            id: Date.now(),
            title: title,
            amount: Number(amount)
        };

        dispatch(addExpense(newExpense));

        setTitle('');
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Titre de dépense"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="number"
                placeholder="Montant"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <button type="submit">
                Ajouter dépense
            </button>

        </form>
    );
}

export default ExpenseForm;