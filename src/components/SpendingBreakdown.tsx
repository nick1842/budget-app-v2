"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


const colors:any = {

Food:"bg-orange-400",
Gas:"bg-blue-400",
Shopping:"bg-purple-400",
Bills:"bg-red-400",
Entertainment:"bg-pink-400",
Savings:"bg-emerald-400",
Other:"bg-zinc-400"

};



export default function SpendingBreakdown(){

const [categories,setCategories] = useState<any[]>([]);



async function load(){

const {data,error}=await supabase
.from("transactions")
.select("*");


if(error){

console.log(error);
return;

}


const totals:any={};



data?.forEach(item=>{

if(item.type==="expense"){

const category =
item.category || "Other";


totals[category] =
(totals[category] || 0)
+
Number(item.amount);

}

});



const result =
Object.entries(totals)
.map(([name,value])=>({

name,
value

}))
.sort(
(a:any,b:any)=>
b.value-a.value
);



setCategories(result);

}



useEffect(()=>{

load();

},[]);



return (

<section className="mt-8">


<h2
className="
text-2xl
font-bold
mb-4
"
>
Spending
</h2>



<div
className="
bg-zinc-900
rounded-[28px]
p-6
space-y-5
"
>


{
categories.length===0 &&

<p className="
text-zinc-500
">
No spending yet
</p>

}



{
categories.map((item:any)=>(


<div
key={item.name}
className="
flex
items-center
justify-between
"
>


<div className="
flex
items-center
gap-3
">


<div
className={`
w-3
h-3
rounded-full

${colors[item.name] || colors.Other}
`}
/>


<p>
{item.name}
</p>


</div>



<p
className="
font-semibold
"
>
{formatMoney(item.value)}
</p>



</div>


))

}



</div>


</section>

);

}