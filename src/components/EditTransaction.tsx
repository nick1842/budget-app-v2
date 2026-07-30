"use client";

import {useState} from "react";
import {supabase} from "@/lib/supabase";


export default function EditTransaction({

transaction,
close,
updated

}:any){


const [title,setTitle]=useState(transaction.title);
const [amount,setAmount]=useState(transaction.amount);



async function save(){


await supabase
.from("transactions")
.update({

title,

amount:Number(amount)

})

.eq(
"id",
transaction.id
);



updated();

close();


}



return(

<div
className="
fixed
inset-0
bg-black/70
flex
items-end
z-50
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
text-xl
font-bold
mb-5
">
Edit Transaction
</h2>


<input

value={title}

onChange={(e)=>
setTitle(e.target.value)
}

className="
bg-zinc-800
rounded-xl
p-3
w-full
mb-3
"

/>



<input

type="number"

value={amount}

onChange={(e)=>
setAmount(e.target.value)
}

className="
bg-zinc-800
rounded-xl
p-3
w-full
mb-5
"

/>



<button

onClick={save}

className="
bg-white
text-black
rounded-xl
w-full
p-4
font-bold
"

>
Save Changes
</button>



</div>


</div>

);

}