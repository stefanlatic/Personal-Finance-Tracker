import { createBrowserRouter } from 'react-router-dom'
import App from '../App';
import Dashboard from '../pages/dashboard/Dashboard';
import Transactions from '../pages/transactions/Transactions';
import Budget from '../pages/budget/Budget';
import Reports from '../pages/reports/Reports';
import AddExpense from '../pages/add_expense/AddExpense';


const router = createBrowserRouter([
    { path: '/', element: <App />, children: [
        { index: true, element: <Dashboard /> },
        { path: 'transactions', element: <Transactions /> },
        { path: 'budget', element: <Budget /> },
        { path: 'reports', element: <Reports /> },
        { path: 'add-expense', element: <AddExpense /> },
    ]},
])

export default router   