"use client";

import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { getWeekStart } from "@/lib/week";


export default function Card() {

  const [budget,setBudget] = useState(0);
  const [spent,setSpent] = useState(0);

  const [editing,setEditing] = useState(false);
  const [value,setValue] = useState("");



  async function load(){

    const {data:budgetData} = await supabase
      .from("weekly_budget")
      .select("*")
      .limit(1)
      .maybeSingle();


    if(budgetData){
      setBudget(Number(budgetData.amount));
    }



    const {data:transactions} = await supabase
      .from("transactions")
      .select("*");



    const start = getWeekStart();


    const total = (transactions || [])
      .filter((transaction)=>{

        return new Date(transaction.created_at) >= start;

      })
      .filter((transaction)=>{

        return transaction.type === "expense";

      })
      .reduce((sum,transaction)=>{

        return sum + Number(transaction.amount);

      },0);



    setSpent(total);

  }




  useEffect(()=>{

    load();

  },[]);







  async function save(){

    const amount = Number(value);

    if(!amount) return;



    const {data} = await supabase
      .from("weekly_budget")
      .select("*")
      .limit(1)
      .maybeSingle();



    if(data){

      await supabase
        .from("weekly_budget")
        .update({
          amount
        })
        .eq(
          "id",
          data.id
        );


    } else {


      await supabase
        .from("weekly_budget")
        .insert({
          amount
        });


    }



    setBudget(amount);
    setValue("");
    setEditing(false);

  }







return (

<div className="
bg-zinc-900
rounded-[28px]
p-6
">


<div className="
flex
justify-between
items-center
">


<div>

<h2 className="
text-xl
font-bold
">

Weekly Budget

</h2>


<p className="
text-zinc-500
text-sm
">

Resets Sunday

</p>


</div>



<button

onClick={()=>{

setValue(String(budget));
setEditing(true);

}}

>

<Pencil size={18}/>

</button>


</div>





<p className="
text-zinc-500
mt-5
">

Remaining

</p>


<h1 className="
text-4xl
font-bold
">

{formatMoney(
budget-spent
)}

</h1>



<p className="
text-zinc-400
mt-3
">

Spent:
{formatMoney(spent)}

</p>





{editing && (

<div className="mt-5">


<input

type="number"

value={value}

onChange={(e)=>setValue(e.target.value)}

className="
bg-zinc-800
rounded-xl
p-4
w-full
"

/>



<button

onClick={save}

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

Save Budget

</button>


</div>

)}



</div>

);

}