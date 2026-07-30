"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";


export default function CreateGoal({
  onCreated
}:{
  onCreated:()=>void;
}){


const [name,setName]=useState("");
const [target,setTarget]=useState("");



async function createGoal(){

if(!name || !target) return;


const {error}=await supabase
.from("savings_goals")
.insert({

name,
target:Number(target),
saved:0,
created_at:new Date().toISOString()

});



if(error){

console.log(error);
return;

}



setName("");
setTarget("");

onCreated();

}



return(

<div className="
bg-zinc-900
rounded-xl
p-5
mt-6
">


<h2 className="text-xl font-bold">
Create Savings Goal
</h2>



<input
className="
w-full
bg-zinc-800
rounded-lg
p-3
mt-4
"
placeholder="Goal name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>



<input
className="
w-full
bg-zinc-800
rounded-lg
p-3
mt-3
"
placeholder="Target amount"
type="number"
value={target}
onChange={(e)=>setTarget(e.target.value)}
/>



<button
onClick={createGoal}
className="
w-full
bg-white
text-black
rounded-lg
p-3
mt-4
font-bold
"
>
Create Goal
</button>


</div>

);

}