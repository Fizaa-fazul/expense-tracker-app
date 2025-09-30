import React, { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { subDays, startOfDay, parseISO, isSameMonth } from "date-fns";

import Header from "./components/Header";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import ExpenseChart from "./components/ExpenseChart";
import "../src/App.css";

const STORAGE_KEY = "expense_tracker_v1";
const THEME_KEY = "expense_tracker_theme_v1";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all"); // all | 7days | month
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "light");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }, [theme]);

  const addTransaction = (tx) => {
    const newTx = { ...tx, id: uuidv4() };
    setTransactions(prev => [newTx, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const clearAll = () => {
    if (confirm("Are you sure you want to remove all transactions?")) {
      setTransactions([]);
    }
  };

  // totals (all transactions)
  const totals = useMemo(() => {
    let income = 0, expense = 0;
    transactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === "income") income += amt;
      else expense += amt;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  // filtered transactions (according to filter) - used for list + chart + export
  const filteredTransactions = useMemo(() => {
    if (filter === "all") return transactions;
    const now = new Date();
    if (filter === "7days") {
      const start = startOfDay(subDays(now, 6)); // last 7 days inclusive
      return transactions.filter(t => {
        try { return parseISO(t.date) >= start; } catch { return false; }
      });
    }
    if (filter === "month") {
      return transactions.filter(t => {
        try { return isSameMonth(parseISO(t.date), now); } catch { return false; }
      });
    }
    return transactions;
  }, [transactions, filter]);

  // CSV export (exports currently filtered transactions)
  const exportCSV = () => {
    if (!filteredTransactions.length) {
      alert("No transactions to export for the selected filter.");
      return;
    }
    const header = ["id","type","amount","description","date"];
    const rows = filteredTransactions.map(t => [
      t.id,
      t.type,
      t.amount,
      `"${(t.description || "").replace(/"/g,'""')}"`,
      t.date
    ]);
    const csv = [header, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  return (
    <div className="app">
      <div className="card header">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onExportCSV={exportCSV}
          onClearAll={clearAll}
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      <div className="grid grid-cols-3" style={{marginTop:16}}>
        <div>
          <div className="card fade-in" style={{marginBottom:12}}>
            <Balance totals={totals} />
          </div>

          <div className="card fade-in" style={{marginBottom:12}}>
            <TransactionForm onAdd={addTransaction} />
          </div>

          <div className="card fade-in">
            <h3 style={{marginBottom:8}}>Transactions</h3>
            <TransactionList transactions={filteredTransactions} onDelete={deleteTransaction} />
          </div>
        </div>

        <div>
          <div className="card fade-in">
            <h3 style={{marginBottom:8}}>Income vs Expense</h3>
            <ExpenseChart transactions={filteredTransactions} />
          </div>

          <div className="card fade-in" style={{marginTop:12}}>
            <div className="small tips">
              <p><strong>Tips:</strong></p>
              <ul>
                <li>Add a date for each transaction (date picker available).</li>
                <li>Use filter to view last 7 days or this month.</li>
                <li>Export CSV to backup data.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
