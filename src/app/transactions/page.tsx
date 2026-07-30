"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { getWeekStart } from "@/lib/week";

import AddTransaction from "@/components/AddTransaction";



export default function TransactionsPage(){


const [transactions,setTransactions]=useState<any[]>([]);

const [editing,setEditing]=useState<any>(null);

const [loading,setLoading]=useState(true);







async function loadTransactions(){


setLoading(true);



const {data,error}=await supabase

.from("transactions")

.select("*")

.order(

"created_at",

{

ascending:false

}

);




if(!error && data){

setTransactions(data);

}



setLoading(false);


}







useEffect(()=>{


loadTransactions();



window.addEventListener(

"refresh-data",

loadTransactions

);



return()=>{

window.removeEventListener(

"refresh-data",

loadTransactions

);


};


},[]);








async function deleteTransaction(id:string){


const confirmed = window.confirm(

"Delete this transaction?"

);



if(!confirmed)
return;




await supabase

.from("transactions")

.delete()

.eq(

"id",

id

);



loadTransactions();


}









const weekStart=getWeekStart();




const weeklyTransactions=

transactions.filter(transaction=>{


return new Date(transaction.created_at)

>=

weekStart;


});







const weeklySpent=

weeklyTransactions.reduce(

(total,transaction)=>{


if(transaction.type==="expense"){

return total + Number(transaction.amount);

}


return total;


},

0

);








if(loading){

return (

<div className="
min-h-screen
bg-black
text-white
flex
items-center
justify-center
"

>

Loading...

</div>

);


}









return (

<main className="
min-h-screen
bg-black
text-white
px-5
pt-6
pb-28
"

>


<h1 className="
text-3xl
font-bold
"

>

Transactions

</h1>


<p className="
text-zinc-500
mt-1
"

>

Weekly spending resets Sunday

</p>









<div className="
bg-zinc-900
rounded-[28px]
p-5
mt-6
"

>


<p className="
text-zinc-500
text-sm
"

>

Spent This Week

</p>


<h2 className="
text-3xl
font-bold
mt-2
"

>

{formatMoney(weeklySpent)}

</h2>


</div>









<div className="
mt-6
"

>

<AddTransaction

onAdded={loadTransactions}

/>

</div>









<div className="
space-y-3
mt-6
"

>


{

transactions.map(transaction=>{


return (

<div

key={transaction.id}

className="
bg-zinc-900
rounded-[28px]
p-5
"

>


<div className="
flex
justify-between
items-start
"

>


<div>

<h3 className="
font-bold
text-lg
"

>

{transaction.title}

</h3>


<p className="
text-zinc-500
text-sm
"

>

{transaction.category}

</p>


<p className="
text-zinc-600
text-xs
mt-1
"

>

{

new Date(transaction.created_at)

.toLocaleDateString()

}

</p>


</div>







<p

className={

transaction.type==="income"

?

"text-emerald-400 font-bold"

:

"text-red-400 font-bold"

}

>

{

transaction.type==="income"

?

"+"

:

"-"

}

{formatMoney(transaction.amount)}

</p>


</div>








<div className="
flex
gap-5
mt-4
"

>


<button

onClick={()=>setEditing(transaction)}

className="
text-emerald-400
"

>

<Pencil size={18}/>

</button>






<button

onClick={()=>deleteTransaction(transaction.id)}

className="
text-red-400
"

>

<Trash2 size={18}/>

</button>


</div>




</div>

);


})


}


</div>





</main>

);


}