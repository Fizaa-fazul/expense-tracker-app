export default function Header({ theme, toggleTheme, onExportCSV, onClearAll, filter, setFilter}){
return(
    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap:12}}>
        <div>
            <h1 style={{margin:0}}>Expense Tracker</h1>
            <div className="small">Add incomes & Expense - Visualize with charts</div>
        </div>

        <div style={{display: "flex", alignItems:"center", gap: 8}}>

            <select value= {filter} onChange={e=> setFilter(e.target.value)} className= "input" style={{width:160}}>
                <option value="all">All</option>
                <option value="7days">Last 7 Days</option>
                <option value="month">This Month</option>

            </select>

            <button onClick={onExportCSV} className="btn btn-outline">Export CSV</button>
            <button onClick={onClearAll} className="btn btn-outline">Clear All</button>


            <button onClick={toggleTheme} className="btn btn-outline" title="Toogle Theme">
                {theme === "dark" ? "light" : "dark"}
            </button>

        </div>

    </div>
);
}