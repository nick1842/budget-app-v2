"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { categories } from "@/lib/categories";


export default function CategoryBudgetEditor({
  open,
  onClose,
}:{
  open:boolean;
  onClose:()=>void;
}){


const [budgets,setBudgets]=useState<any[]>([]);
const [category,setCategory]=useState("");
const [amount,setAmount]=useState("");
const [editingId,setEditingId]=useState<string|null>(null);



async function loadBudgets(){

const {data,error}=await supabase
.from("category_budgets")
.select("*")
.order("category");


if(error){
console.log(error);
return;
}


setBudgets(data || []);

}



useEffect(()=>{

if(open){
loadBudgets();
}

},[open]);



async function saveBudget(){

if(!category || !amount) return;


let result;


if(editingId){

result = await supabase
.from("category_budgets")
.update({
category,
limit_amount:Number(amount)
})
.eq("id",editingId);


}
else{

result = await supabase
.from("category_budgets")
.insert({
category,
limit_amount:Number(amount)
});

}



if(result.error){

console.log(result.error);
return;

}


setCategory("");
setAmount("");
setEditingId(null);

loadBudgets();

}



async function deleteBudget(id:string){

await supabase
.from("category_budgets")
.delete()
.eq("id",id);


loadBudgets();

}



if(!open) return null;



return(

<div className="
bg-zinc-900
rounded-xl
p-5
mt-6
">


<h2 className="text-xl font-bold">
Category Budgets
</h2>



{
budgets.map((budget)=>(

<div
key={budget.id}
className="
bg-zinc-800
rounded-lg
p-3
mt-3
flex
justify-between
"
>


<div>

<p className="font-bold">
{budget.category}
</p>

<p className="text-zinc-400">
${budget.limit_amount}
</p>

</div>


<button
onClick={()=>deleteBudget(budget.id)}
className="text-red-400"
>
Delete
</button>


</div>

))

}



<select
className="
w-full
bg-zinc-800
rounded-lg
p-3
mt-4
"
value={category}
onChange={(e)=>setCategory(e.target.value)}
>


<option value="">
Select Category
</option>


{
categories
.filter(
(cat)=>
editingId ||
!budgets.some(
(b)=>b.category===cat
)
)
.map((cat)=>(

<option
key={cat}
value={cat}
>
{cat}
</option>

))

}


</select>



<input
className="
w-full
bg-zinc-800
rounded-lg
p-3
mt-3
"
placeholder="Weekly Limit"
type="number"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>



<button
onClick={saveBudget}
className="
w-full
bg-white
text-black
rounded-lg
p-3
mt-3
font-bold
"
>
Add Budget
</button>


<button
onClick={onClose}
className="
w-full
text-zinc-400
mt-3
"
>
Close
</button>


</div>

);

}