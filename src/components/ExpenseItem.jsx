function ExpenseItem({name, amount, deleteExpense, index}){
  return (
    <div className="expense-item">
      <h3>{name}</h3>
      <p>₹{amount}</p>
      <button className="delete-btn" onClick={() => deleteExpense(index)}>Delete</button>
    </div>
  )
}
export default ExpenseItem;