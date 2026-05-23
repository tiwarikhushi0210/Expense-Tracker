
import ExpenseItem from "./ExpenseItem";

function ExpenseList({expenses, deleteExpense}){

  return(
    <>
      <h2>Expense History</h2>

      {expenses.length === 0 && (<h3>No Expenses Added</h3>)}

      {expenses.map((item, index) => (
        <ExpenseItem 
           key={index}
           name={item.name}
           amount={item.amount}
           deleteExpense={deleteExpense}
           index={index}></ExpenseItem>
      ))}
    
    
    </>
  )

}
export default ExpenseList;