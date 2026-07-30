"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2, X, Plus } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


export default function AddTransaction({
  onAdded
}:{
  onAdded?:()=>void
}) {


  const [transactions,setTransactions] = useState<any[]>([]);

  const [title,setTitle] = useState("");
  const [amount,setAmount] = useState("");
  const [category,setCategory] = useState("Food");
  const [type,setType] = useState("expense");

  const [editing,setEditing] = useState<any>(null);
  const [open,setOpen] = useState(false);



  const categories = [
    "Food",
    "Gas",
    "School",
    "Bills",
    "Shopping",
    "Entertainment",
    "Other"
  ];





  async function loadTransactions(){

    const {data,error}=await supabase
      .from("transactions")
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


    setTransactions(data || []);

  }





  useEffect(()=>{

    loadTransactions();

  },[]);







  async function saveTransaction(){


    if(!title || !amount)
      return;




    const transaction = {

      title,

      amount:Number(amount),

      type,

      category

    };






    if(editing){


      await supabase
      .from("transactions")
      .update(transaction)
      .eq(
        "id",
        editing.id
      );


    } else {


      await supabase
      .from("transactions")
      .insert(transaction);


    }





    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");

    setEditing(null);
    setOpen(false);


    loadTransactions();

    onAdded?.();

  }







  function editTransaction(item:any){

    setEditing(item);

    setTitle(item.title);

    setAmount(
      String(item.amount)
    );

    setCategory(item.category);

    setType(item.type);

    setOpen(true);

  }








  async function deleteTransaction(id:string){


    const confirmed =
      confirm(
        "Delete this transaction?"
      );


    if(!confirmed)
      return;




    await supabase
    .from("transactions")
    .delete()
    .eq(
      "id",
      id
    );



    loadTransactions();

    onAdded?.();


  }








return (

<div className="space-y-5">


{/* ADD CARD */}

<div className="
bg-zinc-900
rounded-[32px]
p-5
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

{editing
?
"Edit Transaction"
:
"New Transaction"
}

</h2>


<p className="
text-sm
text-zinc-500
">

Track your spending

</p>


</div>



<button

onClick={()=>setOpen(!open)}

className="
bg-zinc-800
rounded-full
p-3
"

>

{
open
?
<X size={20}/>
:
<Plus size={20}/>
}

</button>


</div>







{open && (

<div className="mt-5 space-y-3">



<input

placeholder="What was it?"

value={title}

onChange={(e)=>setTitle(e.target.value)}

className="
w-full
bg-zinc-800
rounded-2xl
p-4
outline-none
"

/>





<input

placeholder="Amount"

type="number"

value={amount}

onChange={(e)=>setAmount(e.target.value)}

className="
w-full
bg-zinc-800
rounded-2xl
p-4
outline-none
"

/>






<div className="
grid
grid-cols-2
gap-3
">


<button

onClick={()=>setType("expense")}

className={`
rounded-2xl
p-4
font-semibold
${
type==="expense"
?
"bg-white text-black"
:
"bg-zinc-800"
}
`}

>

Expense

</button>




<button

onClick={()=>setType("income")}

className={`
rounded-2xl
p-4
font-semibold
${
type==="income"
?
"bg-white text-black"
:
"bg-zinc-800"
}
`}

>

Income

</button>


</div>







<select

value={category}

onChange={(e)=>setCategory(e.target.value)}

className="
w-full
bg-zinc-800
rounded-2xl
p-4
"

>

{categories.map((item)=>(

<option key={item}>

{item}

</option>

))}


</select>







<button

onClick={saveTransaction}

className="
w-full
bg-white
text-black
rounded-2xl
p-4
font-bold
"

>

{
editing
?
"Save Changes"
:
"Add Transaction"
}

</button>




</div>

)}


</div>









{/* TRANSACTION LIST */}


<div className="space-y-3">


{transactions.map((item)=>(


<div

key={item.id}

className="
bg-zinc-900
rounded-[28px]
p-5
flex
justify-between
items-center
"

>


<div>


<h3 className="
font-bold
">

{item.title}

</h3>


<p className="
text-sm
text-zinc-500
">

{item.category}

</p>


<p className="
font-bold
mt-1
">

{
item.type==="expense"
?
"-"
:
"+"
}

{formatMoney(item.amount)}

</p>


</div>




<div className="
flex
gap-3
">


<button

onClick={()=>editTransaction(item)}

>

<Pencil size={18}/>

</button>



<button

onClick={()=>deleteTransaction(item.id)}

>

<Trash2 size={18}/>

</button>


</div>


</div>


))}


</div>


</div>

);

}