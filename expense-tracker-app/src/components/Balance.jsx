export default function Balance({ totals }){
    return(
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div>
                <div className="small">Current Balance</div>
                <div style={{fontSize:28, fontWeight:700}}>{totals.balance.toFixed(2)}</div>
            </div>

            <div style={{display:"flex", gap:24}}>
                <div style={{textAlign:"right"}}>
                    <div className="small">Income</div>
                    <div className="income">+{totals.income.toFixed(2)}</div>
                </div>
                <div style={{textAlign:"right"}}>
                    <div className="small">Expense</div>
                    <div className="expense">-{totals.expense.toFixed(2)}</div>
                </div>
            </div>

            
        </div>

    );
}