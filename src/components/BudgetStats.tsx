"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


export default function BudgetStats(){

const [income,setIncome]=useState(0);
const [spent,setSpent]=useState(0);



async function load(){

const {data,error}=await supabase
.from("transactions")
.select("*");


if(error){
console.log(error);
return;
}



let incomeTotal=0;
let expenseTotal=0;



data?.forEach(item=>{


if(item.type==="income"){

incomeTotal += Number(item.amount);

}
else{

expenseTotal += Number(item.amount);

}


});



setIncome(incomeTotal);
setSpent(expenseTotal);


}



useEffect(()=>{

load();

},[]);



const balance =
income - spent;



return (

<section
className="
bg-gradient-to-br
from-zinc-900
to-zinc-950
rounded-[32px]
p-6
border
border-zinc-800
"
>


<p
className="
text-zinc-400
text-sm
"
>
Available Balance
</p>



<h2
className="
text-5xl
font-bold
mt-2
tracking-tight
"
>
{formatMoney(balance)}
</h2>



<div
className="
grid
grid-cols-2
gap-4
mt-8
"
>


<div
className="
bg-zinc-800/60
rounded-2xl
p-4
"
>

<p className="
text-zinc-400
text-sm
">
Income
</p>


<p className="
text-emerald-400
font-bold
text-xl
mt-1
">
{formatMoney(income)}
</p>


</div>




<div
className="
bg-zinc-800/60
rounded-2xl
p-4
"
>

<p className="
text-zinc-400
text-sm
">
Spent
</p>


<p className="
text-red-400
font-bold
text-xl
mt-1
">
{formatMoney(spent)}
</p>


</div>


</div>



</section>

);

}