import { useSelector, useDispatch } from 'react-redux';
import { deleteExpense } from '../redux/expenseSlice';

function ExpenseTable() {

    const expenses = useSelector(
        state => state.expensestate.expenses
    );

    const dispatch = useDispatch();

    return (
        <table>
            <thead>
                <tr>
                    <th>Titre</th>
                    <th>Montant</th>
                    <th>Supprimer</th>
                </tr>
            </thead>

            <tbody>
                {expenses.map(expense => (
                    <tr key={expense.id}>
                        <td>{expense.title}</td>

                        <td>{expense.amount} DH</td>

                        <td>
                            <button
                                onClick={() => dispatch(deleteExpense(expense.id))}
                            >
                                ✕
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default ExpenseTable;