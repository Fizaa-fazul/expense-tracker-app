import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ transactions }) {
  const { income, expense } = useMemo(() => {
    let inc = 0, exp = 0;
    (transactions || []).forEach(t => {
      const a = Number(t.amount) || 0;
      if (t.type === "income") inc += a;
      else exp += a;
    });
    return { income: inc, expense: exp };
  }, [transactions]);

  // to avoid completely empty chart, give tiny default
  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: (income === 0 && expense === 0) ? [1, 0] : [income, expense],
        backgroundColor: [
          "rgba(22,163,74,0.9)",
          "rgba(239,68,68,0.9)",
        ],
        borderColor: [
          "rgba(22,163,74,1)",
          "rgba(239,68,68,1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { position: "bottom" },
      tooltip: { callbacks: { label: (context) => {
        const value = context.raw || 0;
        return `${context.label}: ${value.toFixed ? value.toFixed(2) : value}`;
      } } }
    },
    maintainAspectRatio: false,
  };

  return (
    <div style={{height:260}}>
      <Pie data={data} options={options} />
    </div>
  );
}
