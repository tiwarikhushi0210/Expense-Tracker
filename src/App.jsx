import { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';
import ExpenseChart from './components/ExpenseChart';


function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (newExpense) => {
    setExpenses([...expenses,newExpense]);
  };

  const totalAmount = expenses.reduce(
    (total, item) => total + Number(item.amount),  //Number converts string for ex:"200" into real number 200
    0   //initial value of total
  );

 const deleteExpense = (indexToDelete) => {

  const updatedExpenses = [...expenses]; //creates copy of array expenses
 
  updatedExpenses.splice(indexToDelete, 1);   //splice helps delete/remove item syntax:splice(startingIndex, noOfItems)

  setExpenses(updatedExpenses);
};
 
  return (
    <div className="main-container">
    <div className="container">
     <h1 className='heading'>Expense Tracker</h1>
     <h2>Total Expense: ₹{totalAmount}</h2>
     <ExpenseForm addExpense={addExpense}></ExpenseForm>
     <ExpenseList expenses={expenses}
                  deleteExpense={deleteExpense}
     ></ExpenseList>
    </div>
     <ExpenseChart expenses={expenses}></ExpenseChart>
    </div>
  )
}

export default App;
