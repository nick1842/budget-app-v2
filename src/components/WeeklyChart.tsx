"use client";

import { useEffect, useState } from "react";
import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";

import { supabase } from "@/lib/supabase";
import { getWeekStart } from "@/lib/week";



export default function WeeklyChart(){


const [data,setData]=useState<any[]>([]);





async function loadChart(){


const {data:transactions}=await supabase

.from("transactions")

.select("*");





if(!transactions)
return;





const weekStart=getWeekStart();





const days=[

"Sunday",

"Monday",

"Tuesday",

"Wednesday",

"Thursday",

"Friday",

"Saturday"

];





const chart=days.map((day,index)=>{


const date=new Date(weekStart);


date.setDate(
weekStart.getDate()+index
);




const amount=transactions.reduce(

(total,transaction)=>{


const transactionDate=new Date(
transaction.created_at
);




if(

transaction.type==="expense"

&&

transactionDate.toDateString()

===

date.toDateString()

){

return total + Number(transaction.amount);

}




return total;


},

0

);






return {

day,

amount

};


});





setData(chart);


}







useEffect(()=>{


loadChart();



window.addEventListener(
"refresh-data",
loadChart
);



return()=>{

window.removeEventListener(
"refresh-data",
loadChart
);


};


},[]);








return (

<div className="
bg-zinc-900
rounded-[28px]
p-6
mt-5
"

>


<div className="
flex
justify-between
mb-5
"

>

<h2 className="
font-bold
text-xl
"

>

Weekly Spending

</h2>


<p className="
text-xs
text-zinc-500
"

>

Sunday reset

</p>


</div>






<div className="
h-[250px]
"

>

<ResponsiveContainer
width="100%"
height="100%"
>


<BarChart data={data}>


<XAxis

dataKey="day"

tickFormatter={(value)=>

value.substring(0,3)

}

/>


<YAxis />



<Tooltip />



<Bar

dataKey="amount"

/>



</BarChart>


</ResponsiveContainer>


</div>





</div>

);


}