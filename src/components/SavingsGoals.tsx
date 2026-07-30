"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { confirmDelete } from "@/lib/confirmDelete";


export default function SavingsGoals(){

const [goals,setGoals]=useState<any[]>([]);

const [name,setName]=useState("");
const [target,setTarget]=useState("");

const [editing,setEditing]=useState<any>(null);

const [adding,setAdding]=useState<any>(null);
const [addAmount,setAddAmount]=useState("");






async function load(){

const {data,error}=await supabase
.from("savings_goals")
.select("*")
.order(
"created_at",
{
ascending:false
}
);


if(error){

console.log(error);
return;

}


setGoals(data || []);

}





useEffect(()=>{

load();

},[]);








async function saveGoal(){

if(!name || !target)
return;



if(editing){


await supabase
.from("savings_goals")
.update({

name,

target:Number(target)

})
.eq(
"id",
editing.id
);



setEditing(null);


}

else{


await supabase
.from("savings_goals")
.insert({

name,

target:Number(target),

saved:0

});


}




setName("");
setTarget("");

load();


}







function editGoal(goal:any){

setEditing(goal);

setName(goal.name);

setTarget(String(goal.target));


}








async function deleteGoal(goal:any){


if(
!confirmDelete("savings goal")
)
return;



let refund=false;



if(Number(goal.saved)>0){


refund = window.confirm(

`This goal has ${formatMoney(goal.saved)} saved. Return this money to your balance?`

);


}






if(refund){


await supabase
.from("transactions")
.insert({

title:
`Returned savings from ${goal.name}`,

amount:
Number(goal.saved),

type:
"income",

category:
"Savings"

});


}







await supabase
.from("savings_goals")
.delete()
.eq(
"id",
goal.id
);



load();


}









async function addMoney(){

if(!addAmount || !adding)
return;



const amount =
Number(addAmount);





await supabase
.from("savings_goals")
.update({

saved:
Number(adding.saved)
+
amount

})
.eq(
"id",
adding.id
);







await supabase
.from("transactions")
.insert({

title:
`Saved for ${adding.name}`,

amount,

type:
"expense",

category:
"Savings"

});







setAdding(null);

setAddAmount("");

load();


}








return(

<section className="mt-8">


<h2 className="
text-2xl
font-bold
mb-4
">

Savings Goals

</h2>





<div className="
bg-zinc-900
rounded-[28px]
p-6
mb-5
">


<input

placeholder="Goal name"

value={name}

onChange={(e)=>setName(e.target.value)}

className="
w-full
bg-zinc-800
rounded-xl
p-4
mb-3
"

/>





<input

type="number"

placeholder="Target amount"

value={target}

onChange={(e)=>setTarget(e.target.value)}

className="
w-full
bg-zinc-800
rounded-xl
p-4
mb-4
"

/>





<button

onClick={saveGoal}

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
"Save Goal"
:
"Create Goal"
}

</button>


</div>







<div className="space-y-4">


{goals.map(goal=>{


const percent = goal.target
?
Math.min(
(goal.saved / goal.target)*100,
100
)
:
0;



return(

<div

key={goal.id}

className="
bg-zinc-900
rounded-[28px]
p-6
"

>


<div className="
flex
justify-between
">


<div>

<h3 className="
text-xl
font-bold
">

{goal.name}

</h3>


<p className="
text-zinc-500
">

{formatMoney(goal.saved)}
/
{formatMoney(goal.target)}

</p>


</div>





<div className="
flex
gap-3
">


<button

onClick={()=>editGoal(goal)}

className="
text-emerald-400
"

>

Edit

</button>



<button

onClick={()=>deleteGoal(goal)}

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







<button

onClick={()=>setAdding(goal)}

className="
mt-5
bg-emerald-400
text-black
rounded-full
px-5
py-2
font-bold
"

>

+ Add Money

</button>




</div>


);


})}



</div>








{adding && (

<div

className="
fixed
inset-0
bg-black/70
z-50
flex
items-end
"

>


<div

className="
bg-zinc-900
w-full
rounded-t-[32px]
p-6
"

>


<h2 className="
text-2xl
font-bold
mb-4
">

Add Money

</h2>




<input

type="number"

placeholder="Amount"

value={addAmount}

onChange={(e)=>setAddAmount(e.target.value)}

className="
w-full
bg-zinc-800
rounded-xl
p-4
mb-4
"

/>





<button

onClick={addMoney}

className="
w-full
bg-white
text-black
rounded-xl
p-4
font-bold
mb-3
"

>

Save

</button>




<button

onClick={()=>setAdding(null)}

className="
w-full
bg-zinc-800
rounded-xl
p-4
font-bold
"

>

Cancel

</button>



</div>


</div>

)}



</section>

);

}