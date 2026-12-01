import { useSelector } from 'react-redux';

function SummaryCards() {

    const budget = useSelector(
        state => state.budgetstate.budget.reduce((total,a)=>total+a,0)
    );

    const expenses = useSelector(
        state => state.expensestate.expenses
    );

    const totalExpenses = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    const difference = budget - totalExpenses;

    return (
        <div className="cards">

            <div className="card budget">
                💰 Budget
                <h3>{budget} DH</h3>
            </div>

            <div className="card expenses">
                💸 Dépenses
                <h3>{totalExpenses} DH</h3>
            </div>

            <div
                className="card difference"
                style={{
                    background: difference >= 0 ? '#5cf69e' : '#ef4444',
                    border: difference >= 0
                        ? '5px solid #29e379'
                        : '5px solid #be123c'
                }}
            >
                ⚖️ Écart
                <h3>{difference} DH</h3>
            </div>

        </div>
    );
}

export default SummaryCards;