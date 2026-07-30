"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


export default function BalanceCard(){

const [balance,setBalance]=useState(0);



async function loadBalance(){


const {data,error}=await supabase
.from("transactions")
.select("*");



if(error){

console.log(error);
return;

}





const total=(data || [])
.reduce((sum,transaction)=>{


if(transaction.type==="income"){

return sum + Number(transaction.amount);

}


return sum - Number(transaction.amount);


},0);





setBalance(total);


}





useEffect(()=>{

loadBalance();


},[]);







return (

<div

className="
bg-zinc-900
rounded-[28px]
p-6
"

>


<p className="
text-zinc-500
text-sm
">

Current Balance

</p>



<h1 className="
text-4xl
font-bold
mt-2
">

{formatMoney(balance)}

</h1>



<p className="
text-zinc-500
mt-3
">

Available money

</p>



</div>

);


}