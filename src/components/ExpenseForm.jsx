import { useState } from "react";

function ExpenseForm({addExpense}){

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const handleAddExpense = () =>{

     if (expenseName === "" || expenseAmount === "") {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      name: expenseName,
      amount: expenseAmount,
    };

    addExpense(newExpense);

    setExpenseName("");
    setExpenseAmount("");
  };

 return(
   <div className="form-conatiner">
     <h2>Add Expense</h2>
     <input type="text"
            placeholder="Enter expense name"
            value={expenseName}
            onChange={(event) => setExpenseName(event.target.value)}>
     </input>
     <input type="number" 
            placeholder="Enter amount"
            value={expenseAmount}
            onChange={(event) => setExpenseAmount(event.target.value)}>
      </input>
      <span className="btn-conatiner">
     <button onClick={handleAddExpense}>Add Expense</button>
     </span>
   </div>
 );
};

export default ExpenseForm;