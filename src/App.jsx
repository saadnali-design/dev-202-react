import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BudgetForm from './components/BudgetForm';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';


function App() {
    return (
        <div className="container">

            <Header />

            <SummaryCards />

            <div className="content">

                <div className="forms">
                    <BudgetForm />
                    <ExpenseForm />
                </div>

                <div className="table-container">
                    <ExpenseTable />
                </div>

            </div>

        </div>
    );
}

export default App;