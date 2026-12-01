import { useState } from "react";
import { useDispatch } from "react-redux";
import { setBudget } from "../redux/budgetSlice";
export default function BudgetForm(){
    const dispatch=useDispatch()
    const [budget,setBudgets]=useState("")
    function ajouter(e){
        e.preventDefault()
        dispatch(setBudget(Number(budget)))

    }
    return (<div>
        <form onSubmit={ajouter}>
        <input type="number" value={budget} onChange={(e)=>setBudgets(e.target.value)}/>
        <button type="submit">Ajouter budget</button>
        </form>


    </div>)
}