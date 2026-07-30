"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import BudgetEditor from "./BudgetEditor";


export default function WeeklyBudget(){

const [budget,setBudget]=useState<any>(null);
const [spent,setSpent]=useState(0);
const [editing,setEditing]=useState(false);



async function loadBudget(){

const {data,error}=await supabase
.from("weekly_budget")
.select("*")
.limit(1)
.single();


if(error){
console.log(error);
return;
}


setBudget(data);


}



async function loadSpent(){

const {data,error}=await supabase
.from("transactions")
.select("*");


if(error){
console.log(error);
return;
}


let total=0;


data.forEach((transaction)=>{

if(transaction.type==="expense"){

total += Number(transaction.amount);

}

});


setSpent(total);

}



useEffect(()=>{

loadBudget();
loadSpent();

},[]);



if(!budget) return null;



const percent =
Math.min(
(spent / budget.amount) * 100,
100
);



let color="bg-green-500";


if(percent >= 90){
color="bg-red-500";
}
else if(percent >= 75){
color="bg-orange-500";
}
else if(percent >= 50){
color="bg-yellow-500";
}



return(

<div className="
bg-zinc-900
rounded-xl
p-5
mt-6
">


<div className="flex justify-between items-center">

<h2 className="text-xl font-bold">
Weekly Budget
</h2>


<button
onClick={()=>setEditing(!editing)}
className="text-blue-400"
>
Edit
</button>

</div>



<p className="text-zinc-400 mt-2">
{formatMoney(spent)}
{" / "}
{formatMoney(budget.amount)}
</p>



<div className="
bg-zinc-800
rounded-full
h-3
mt-4
overflow-hidden
">


<div
className={`${color} h-3 rounded-full`}
style={{
width:`${percent}%`
}}
/>


</div>



<p className="text-zinc-400 mt-3">
{percent.toFixed(0)}% used
</p>



{
editing &&

<BudgetEditor
currentBudget={budget.amount}
budgetId={budget.id}
onClose={()=>setEditing(false)}
/>

}


</div>

);

}