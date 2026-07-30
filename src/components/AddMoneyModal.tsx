"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";


export default function AddMoneyModal({

goal,
open,
onClose,
onUpdated

}:any){


const [amount,setAmount]=useState("");



if(!open)
return null;



async function add(){


if(!amount)
return;



await supabase
.from("savings_goals")
.update({

saved:
Number(goal.saved || 0)
+
Number(amount)

})
.eq(
"id",
goal.id
);



onUpdated?.();


}



return(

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
bg-zinc-950
rounded-t-[32px]
w-full
p-6
pb-10
"
>


<h2
className="
text-2xl
font-bold
mb-4
"
>
Add Money
</h2>


<input

type="number"

placeholder="Amount"

value={amount}

onChange={(e)=>
setAmount(e.target.value)
}

className="
w-full
bg-zinc-900
rounded-2xl
p-4
mb-4
"

/>


<button

onClick={add}

className="
w-full
bg-white
text-black
rounded-2xl
p-4
font-bold
"

>
Save
</button>



<button

onClick={onClose}

className="
w-full
mt-3
text-zinc-400
"

>
Cancel
</button>


</div>


</div>

);

}