"use client";

import { useEffect, useState } from "react";


export default function DashboardHeader(){

const [date,setDate]=useState("");



useEffect(()=>{

setDate(
new Date()
.toLocaleDateString(
"en-US",
{
weekday:"long",
month:"short",
day:"numeric"
}
)
);

},[]);



return (

<header
className="
mb-6
"
>


<p
className="
text-zinc-500
text-sm
"
>
{date}
</p>


<div
className="
flex
justify-between
items-center
mt-2
"
>


<div>

<h1
className="
text-4xl
font-bold
tracking-tight
"
>
Budget
</h1>


<p
className="
text-zinc-400
mt-1
"
>
Your money overview
</p>


</div>



<div
className="
w-12
h-12
rounded-full
bg-zinc-900
flex
items-center
justify-center
text-xl
"
>
💰
</div>


</div>


</header>

);

}