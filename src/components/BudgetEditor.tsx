"use client";

import {useState} from "react";
import {supabase} from "@/lib/supabase";


export default function BudgetEditor({
currentBudget,
budgetId,
onClose
}:{
currentBudget:number;
budgetId:string;
onClose:()=>void;
}){


const [amount,setAmount]=useState(
currentBudget.toString()
);



async function save(){

const {error}=await supabase
.from("weekly_budget")
.update({
amount:Number(amount)
})
.eq("id",budgetId);


if(error){

console.log(error);
return;

}


onClose();

window.location.reload();

}



return(

<div className="mt-4">


<input
className="
w-full
bg-zinc-800
rounded-lg
p-3
"
type="number"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>


<button
onClick={save}
className="
mt-3
w-full
bg-white
text-black
rounded-lg
p-3
font-bold
"
>
Save Budget
</button>


</div>

);

}