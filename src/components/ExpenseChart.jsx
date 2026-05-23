import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);
function ExpenseChart({expenses}){
  const labels= expenses.map(
    (item) => item.name
  );

  const amounts=expenses.map(
    (item) => item.amount
  );

  const data={
    labels:labels,
    datasets : [
      {
        label:"Expenses",
        data: amounts,
        backgroundColor:[
        "#ff6384",
        "#36a2eb",
        "#ffce56",
        "#4bc0c0",
        "#9966ff"
        ],
        borderWidth: 1
      }
    ]
  };
return (
  <div className="chart-container">
   <h2 className='heading'>Expense Overview</h2>
    <Pie data={data}></Pie>
  </div>
);
}
export default ExpenseChart;