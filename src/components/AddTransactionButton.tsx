"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import TransactionForm from "@/components/AddTransaction";



export default function AddTransactionButton(){


const [open,setOpen] = useState(false);



return (

<>

<button

onClick={()=>setOpen(true)}

className="
fixed
right-6
bottom-28
z-40
w-16
h-16
rounded-full
bg-emerald-400
text-black
shadow-xl
flex
items-center
justify-center
active:scale-95
transition
"

>

<Plus size={30}/>

</button>





{

open &&

<div

className="
fixed
inset-0
z-50
bg-black/70
flex
items-end
"

>


<div

className="
w-full
max-w-md
mx-auto
bg-zinc-900
rounded-t-[36px]
p-6
pb-10
"

>


<div

className="
flex
items-center
justify-between
mb-5
"

>


<h2

className="
text-2xl
font-bold
"

>

Add Transaction

</h2>



<button

onClick={()=>setOpen(false)}

className="
text-zinc-400
"

>

<X size={24}/>

</button>


</div>





<TransactionForm

onAdded={()=>{

setOpen(false);

}}

/>




</div>


</div>


}



</>

);

}