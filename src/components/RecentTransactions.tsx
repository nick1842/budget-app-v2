"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


const icons:any = {

Food:"🍔",
Gas:"⛽",
Shopping:"🛒",
Bills:"🏠",
Entertainment:"🎮",
Savings:"💰",
Other:"💳"

};




export default function RecentTransactions(){


const [transactions,setTransactions]=useState<any[]>([]);



async function load(){


const {data,error}=await supabase

.from("transactions")

.select("*")

.order(

"created_at",

{
ascending:false
}

)

.limit(5);



if(error){

console.log(error);

return;

}



setTransactions(data || []);


}





useEffect(()=>{

load();

},[]);







return(


<section className="mb-8">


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

Recent

</h2>



<Link

href="/transactions"

className="
text-emerald-400
text-sm
font-semibold
"

>

See All

</Link>



</div>







<div className="
space-y-3
">


{

transactions.length === 0 &&

<div className="
bg-zinc-900
rounded-[28px]
p-6
text-zinc-500
"

>

No transactions yet

</div>


}







{

transactions.map(item=>(


<div

key={item.id}

className="
bg-zinc-900
rounded-[26px]
p-4
flex
items-center
justify-between
"

>






<div className="
flex
items-center
gap-4
"

>


<div

className="
w-12
h-12
rounded-full
bg-zinc-800
flex
items-center
justify-center
text-xl
"

>

{
icons[item.category]
||
"💳"
}

</div>





<div>


<p className="
font-semibold
"

>

{item.title}

</p>



<p className="
text-sm
text-zinc-500
"

>

{item.category}

</p>



</div>



</div>







<p

className={

`
font-bold

${
item.type==="income"

?

"text-emerald-400"

:

"text-red-400"

}

`

}

>


{

item.type==="income"

?

"+"

:

"-"

}


{formatMoney(item.amount)}


</p>







</div>


))


}



</div>






</section>


);


}