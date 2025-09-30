import { useState } from "react";

export default function TransactionForm ({onAdd}){
    const today = new Date().toISOString().slice(0,10);
    const [description, setDescription]= useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("expense");
    const [date,setDate] = useState(today);

    const submit = (e) =>{
        e.preventDefault();
        const num = Number(amount);
        if(!description.trim() || !amount || isNaN(num)){
            alert("please enter a valid description and amount");
            return;
        }

        onAdd({
            description: description.trim(),
            amount: Math.abs(num),
            type,
            date: new Date(date).toISOString()

        });

        //reset
        setDescription("")
        setAmount("")
        setType("expense")
        setDate(today);

    };

    return(
        <form onSubmit={submit} style={{display:"grid", gap:8}}>
            <label className="small">Description</label>
            <input className="input" value={description} onChange={e => setDescription(e.target.value)} placeholder="eg: Groceries, Salary"/>

            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8}}>
                <div>
                    <label className="small">Amount</label>
                    <input className="input" type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00"/>
                </div>

                 <div>
          <label className="small">Type</label>
          <select className="input" value={type} onChange={e=>setType(e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="small">Date</label>
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"flex-end"}}>
        <button type="submit" className="btn btn-primary">Add Transaction</button>
      </div>
    </form>
            
    );


}