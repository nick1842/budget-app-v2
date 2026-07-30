"use client";

import { useEffect,useState } from "react";
import { Pencil,Trash2 } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { getWeekStart } from "@/lib/week";


export default function BudgetsPage(){


const [budgets,setBudgets] = useState<any[]>([]);
const [transactions,setTransactions] = useState<any[]>([]);


const [category,setCategory] = useState("");
const [amount,setAmount] = useState("");

const [editing,setEditing] = useState<any>(null);







async function load(){


const {data:b} = await supabase
.from("budgets")
.select("*")
.order("created_at");



setBudgets(b || []);





const {data:t} = await supabase
.from("transactions")
.select("*");



const start=getWeekStart();



setTransactions(

(t || []).filter((transaction)=>{

return new Date(transaction.created_at)>=start;

})

);


}






useEffect(()=>{

load();

},[]);







async function saveBudget(){


if(!category || !amount)
return;



const data={

category,

amount:Number(amount)

};




if(editing){


await supabase
.from("budgets")
.update(data)
.eq(
"id",
editing.id
);


}else{


await supabase
.from("budgets")
.insert(data);


}



setCategory("");
setAmount("");
setEditing(null);


load();


}








function getSpent(category:string){


return transactions
.filter((transaction)=>{

return transaction.category === category;

})
.reduce((total,transaction)=>{

return total + Number(transaction.amount);

},0);


}







async function deleteBudget(id:string){


await supabase
.from("budgets")
.delete()
.eq(
"id",
id
);



load();


}








return (

<div className="space-y-5">


<div className="
bg-zinc-900
rounded-[28px]
p-6
">


<h1 className="
text-3xl
font-bold
">

Budgets

</h1>


<p className="
text-zinc-500
">

Spending resets Sunday

</p>



<input

placeholder="Category"

value={category}

onChange={(e)=>setCategory(e.target.value)}

className="
bg-zinc-800
rounded-xl
p-4
w-full
mt-5
"

/>



<input

placeholder="Weekly limit"

type="number"

value={amount}

onChange={(e)=>setAmount(e.target.value)}

className="
bg-zinc-800
rounded-xl
p-4
w-full
mt-3
"

/>



<button

onClick={saveBudget}

className="
bg-white
text-black
rounded-xl
p-4
w-full
mt-3
font-bold
"

>

{editing ? "Save":"Add Budget"}

</button>


</div>








{budgets.map((budget)=>(


<div

key={budget.id}

className="
bg-zinc-900
rounded-[28px]
p-6
"


>


<div className="
flex
justify-between
">


<div>

<h2 className="
text-xl
font-bold
">

{budget.category}

</h2>


<p>

{formatMoney(
getSpent(budget.category)
)}
/
{formatMoney(
budget.amount
)}

</p>


</div>




<div className="flex gap-3">


<button

onClick={()=>{

setEditing(budget);
setCategory(budget.category);
setAmount(String(budget.amount));

}}

>

<Pencil/>

</button>



<button

onClick={()=>deleteBudget(budget.id)}

>

<Trash2/>

</button>


</div>


</div>


</div>


))}



</div>

);

}