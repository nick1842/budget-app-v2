"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


export default function BudgetProgress(){

const [budget,setBudget]=useState(0);
const [spent,setSpent]=useState(0);



async function load(){

const {data:budgetData}=await supabase
.from("budgets")
.select("*")
.limit(1)
.single();



const {data:transactions}=await supabase
.from("transactions")
.select("*");



let totalSpent=0;


transactions?.forEach(t=>{

if(t.type==="expense"){

totalSpent += Number(t.amount);

}

});



setBudget(Number(budgetData?.amount || 0));
setSpent(totalSpent);


}



useEffect(()=>{

load();

},[]);



const percent = budget
?
Math.min(
(spent/budget)*100,
100
)
:
0;



return(

<div className="
bg-zinc-900
rounded-[28px]
p-6
mt-6
">


<div className="
flex
justify-between
items-center
mb-4
">

<div>

<p className="
text-zinc-400
text-sm
">
Monthly Budget
</p>

<h2 className="
text-2xl
font-bold
">
{formatMoney(budget)}
</h2>

</div>


<p className="
text-zinc-400
">
{Math.round(percent)}%
</p>


</div>



<div className="
h-4
bg-zinc-800
rounded-full
overflow-hidden
"
>

<div
className={`
h-full
rounded-full

${
percent > 90
?
"bg-red-500"
:
percent > 70
?
"bg-orange-400"
:
"bg-green-400"
}

`}
style={{
width:`${percent}%`
}}
/>


</div>



<p className="
text-zinc-400
text-sm
mt-4
">

{formatMoney(spent)}
spent this month

</p>



</div>

);

}