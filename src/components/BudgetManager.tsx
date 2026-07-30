"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { confirmDelete } from "@/lib/confirmDelete";


const categories = [
"Food",
"Gas",
"Shopping",
"Bills",
"Entertainment",
"Other"
];



export default function BudgetManager(){


const [budgets,setBudgets]=useState<any[]>([]);

const [spent,setSpent]=useState<any>({});


const [category,setCategory]=useState("Food");

const [amount,setAmount]=useState("");

const [editing,setEditing]=useState<any>(null);





async function load(){


const {data:budgetData}=await supabase

.from("budgets")

.select("*")

.order(
"created_at",
{
ascending:false
}
);



const {data:transactionData}=await supabase

.from("transactions")

.select("*");



const totals:any={};



transactionData?.forEach(item=>{


if(item.type==="expense"){

totals[item.category] =

(totals[item.category] || 0)

+

Number(item.amount);


}


});



setBudgets(
budgetData || []
);


setSpent(
totals
);


}





useEffect(()=>{

load();

},[]);







async function saveBudget(){


if(!category || !amount)
return;



if(editing){


await supabase

.from("budgets")

.update({

category,

amount:Number(amount)

})

.eq(

"id",

editing.id

);



setEditing(null);



}

else{


await supabase

.from("budgets")

.insert({

category,

amount:Number(amount)

});


}



setCategory("Food");

setAmount("");

load();


}








function editBudget(item:any){


setEditing(item);

setCategory(item.category);

setAmount(item.amount);


}







async function remove(id:string){


if(
!confirmDelete("budget")
)
return;



await supabase

.from("budgets")

.delete()

.eq(
"id",
id
);



load();


}







return(


<section className="mt-8">


<div className="
flex
justify-between
items-center
mb-4
">


<h2 className="
text-2xl
font-bold
">

Budgets

</h2>


</div>







<div className="
bg-zinc-900
rounded-[28px]
p-6
mb-5
">


<select

value={category}

onChange={(e)=>

setCategory(e.target.value)

}

className="
w-full
bg-zinc-800
rounded-xl
p-3
mb-3
"

>

{
categories.map(cat=>

<option key={cat}>
{cat}
</option>

)
}

</select>




<input

type="number"

placeholder="Monthly limit"

value={amount}

onChange={(e)=>

setAmount(e.target.value)

}

className="
w-full
bg-zinc-800
rounded-xl
p-3
mb-4
"

/>





<button

onClick={saveBudget}

className="
w-full
bg-white
text-black
rounded-xl
p-4
font-bold
"

>

{
editing
?
"Save Budget"
:
"Create Budget"
}

</button>


</div>








<div className="
space-y-4
">


{

budgets.map(item=>{


const used =
spent[item.category] || 0;


const percent =
item.amount
?
Math.min(
(used / item.amount) * 100,
100
)
:
0;



return(

<div

key={item.id}

className="
bg-zinc-900
rounded-[28px]
p-6
"

>


<div className="
flex
justify-between
"

>

<div>


<h3 className="
text-xl
font-bold
">

{item.category}

</h3>



<p className="
text-zinc-500
"

>

{formatMoney(used)}
/
{formatMoney(item.amount)}

</p>


</div>



<div className="
flex
gap-3
">


<button

onClick={()=>editBudget(item)}

className="
text-emerald-400
"

>

Edit

</button>



<button

onClick={()=>remove(item.id)}

className="
text-red-400
"

>

Delete

</button>



</div>


</div>






<div

className="
h-3
bg-zinc-800
rounded-full
mt-5
overflow-hidden
"

>

<div

className="
h-full
bg-emerald-400
rounded-full
"

style={{

width:`${percent}%`

}}

/>


</div>




</div>


);


})


}



</div>


</section>


);


}