import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

function InputForm(props){
  
  const [title,setTitle]=useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const nav = useNavigate();
  function handleSubmit(){
    props.onAddExpense({
         title:title,
        amount:amount,
        date: date,
    });
    setTitle("");
    setAmount("");
    setDate("");
    nav('/expenses');
  }
  const [category, setCategory] = useState("Food");
    return(
        <>
        <h2>Add new Expense</h2>
        
        <input type="text" placeholder="Enter expense name" value={title} onChange={(e)=>setTitle(e.target.value)} />

        <input type="number" placeholder="Enter the amount" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
        <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
>
    <option value="Food">Food</option>
    <option value="Travel">Travel</option>
    <option value="Shopping">Shopping</option>
    <option value="Education">Education</option>
    <option value="Other">Other</option>
</select>
<input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
/>
        <button onClick={handleSubmit}>Add Expense</button>

        </>
    );
}
export default InputForm;