import React from "react";
import { format } from "date-fns";

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions || transactions.length === 0) {
    return <div className="small">No transactions to show.</div>;
  }

  // sort by date desc
  const sorted = [...transactions].sort((a,b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      {sorted.map(tx => (
        <div key={tx.id} className="tx-item card" style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
          <div>
            <div style={{fontWeight:600}}>{tx.description}</div>
            <div className="small">{format(new Date(tx.date), "dd MMM yyyy")}</div>
          </div>

          <div style={{display:"flex", alignItems:"center", gap:12}}>
            <div className={tx.type === "income" ? "income" : "expense"}>
              {tx.type === "income" ? "+" : "-"}{Number(tx.amount).toFixed(2)}
            </div>
            <button onClick={() => onDelete(tx.id)} className="btn btn-outline" style={{padding:"6px 8px"}}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
