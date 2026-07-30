"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";


export default function SpendingChart(){

const [data,setData] = useState<any[]>([]);



async function load(){

const {data:transactions,error}=await supabase
.from("transactions")
.select("*")
.order("created_at",{ascending:true});



if(error){

console.log(error);
return;

}



const days:any={};



transactions?.forEach(item=>{

if(item.type==="expense"){

const date =
new Date(item.created_at)
.toLocaleDateString(
"en-US",
{
weekday:"short"
}
);



days[date] =
(days[date] || 0)
+
Number(item.amount);

}

});



setData(

Object.entries(days)
.map(([day,amount])=>({

day,
amount

}))

);



}



useEffect(()=>{

load();

},[]);



return(

<section className="mt-8">


<h2
className="
text-2xl
font-bold
mb-4
"
>
Spending Trend
</h2>



<div
className="
bg-zinc-900
rounded-[28px]
p-5
h-64
"
>


{
data.length ?

<ResponsiveContainer
width="100%"
height="100%"
>


<LineChart
data={data}
>


<XAxis
dataKey="day"
stroke="#71717a"
/>


<Tooltip
contentStyle={{
background:"#18181b",
border:"none",
borderRadius:"16px"
}}
/>


<Line

type="monotone"

dataKey="amount"

stroke="#34d399"

strokeWidth={3}

dot={false}

/>


</LineChart>


</ResponsiveContainer>


:

<div
className="
h-full
flex
items-center
justify-center
text-zinc-500
"
>
No spending data yet
</div>


}


</div>


</section>

);

}