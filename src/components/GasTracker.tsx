"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";


export default function GasTracker() {

  const [trips, setTrips] = useState<any[]>([]);

  const [purpose, setPurpose] = useState("");
  const [miles, setMiles] = useState("");

  const [mpg, setMpg] = useState(25);
  const [gasPrice, setGasPrice] = useState(3);

  const [editingId, setEditingId] = useState<string | null>(null);



  async function loadData() {

    const { data: tripsData, error } = await supabase
      .from("gas_logs")
      .select("*")
      .order("created_at", {
        ascending:false
      });


    if(error){
      console.log(error);
      return;
    }


    setTrips(tripsData || []);




    const {data: settings}=await supabase
      .from("gas_settings")
      .select("*")
      .limit(1)
      .single();


    if(settings){

      setMpg(Number(settings.mpg));
      setGasPrice(Number(settings.gas_price));

    }

  }





  useEffect(()=>{

    loadData();

  },[]);






  async function addTrip(){


    if(!purpose || !miles){
      return;
    }



    const distance = Number(miles);

    const gallons = distance / mpg;

    const cost = gallons * gasPrice;



    const trip = {

      purpose,

      miles: distance,

      gallons: Number(gallons.toFixed(2)),

      price: Number(gasPrice),

      cost: Number(cost.toFixed(2))

    };




    if(editingId){


      await supabase
      .from("gas_logs")
      .update(trip)
      .eq(
        "id",
        editingId
      );


      setEditingId(null);


    } else {


      await supabase
      .from("gas_logs")
      .insert(trip);


    }



    setPurpose("");
    setMiles("");

    loadData();


    window.dispatchEvent(
      new Event("refresh-data")
    );


  }






  async function deleteTrip(id:string){


    if(!confirm("Delete this trip?")){
      return;
    }


    await supabase
    .from("gas_logs")
    .delete()
    .eq(
      "id",
      id
    );


    loadData();


  }






  function editTrip(trip:any){

    setEditingId(trip.id);

    setPurpose(
      trip.purpose || ""
    );

    setMiles(
      String(trip.miles)
    );

  }






  async function saveSettings(){


    const {data}=await supabase
    .from("gas_settings")
    .select("*")
    .limit(1)
    .single();




    if(data){

      await supabase
      .from("gas_settings")
      .update({

        mpg,
        gas_price:gasPrice

      })
      .eq(
        "id",
        data.id
      );


    } else {


      await supabase
      .from("gas_settings")
      .insert({

        mpg,
        gas_price:gasPrice

      });


    }


  }







  return (

<div className="space-y-5">


<div className="
bg-zinc-900
rounded-[28px]
p-6
">


<h2 className="text-xl font-bold">
Add Trip
</h2>



<input

className="
w-full
bg-zinc-800
rounded-xl
p-4
mt-4
"

placeholder="Reason"

value={purpose}

onChange={(e)=>setPurpose(e.target.value)}

/>




<input

className="
w-full
bg-zinc-800
rounded-xl
p-4
mt-3
"

placeholder="Distance (miles)"

type="number"

value={miles}

onChange={(e)=>setMiles(e.target.value)}

/>




<button

onClick={addTrip}

className="
w-full
bg-emerald-400
text-black
rounded-xl
p-4
mt-4
font-bold
"

>

{editingId ? "Save Trip" : "Add Trip"}

</button>


</div>







<div className="
bg-zinc-900
rounded-[28px]
p-6
">


<h2 className="text-xl font-bold">
Trip History
</h2>



<div className="space-y-3 mt-4">


{trips.map((trip)=>(

<div

key={trip.id}

className="
bg-zinc-800
rounded-2xl
p-4
"


>


<div className="flex justify-between">


<div>

<p className="font-bold">

{trip.purpose || "Trip"}

</p>


<p className="text-zinc-400">

{trip.miles} miles

</p>


</div>


<p className="text-emerald-400 font-bold">

{formatMoney(trip.cost)}

</p>


</div>



<div className="flex gap-4 mt-3">


<button
onClick={()=>editTrip(trip)}
>

<Pencil size={18}/>

</button>



<button
onClick={()=>deleteTrip(trip.id)}
>

<Trash2 size={18}/>

</button>


</div>


</div>


))}


</div>


</div>









<div className="
bg-zinc-900
rounded-[28px]
p-6
">


<h2 className="text-xl font-bold">
⚙️ Settings
</h2>



<input

className="
w-full
bg-zinc-800
rounded-xl
p-4
mt-4
"

type="number"

value={mpg}

onChange={(e)=>setMpg(Number(e.target.value))}

placeholder="MPG"

/>




<input

className="
w-full
bg-zinc-800
rounded-xl
p-4
mt-3
"

type="number"

value={gasPrice}

onChange={(e)=>setGasPrice(Number(e.target.value))}

placeholder="Gas Price"

/>




<button

onClick={saveSettings}

className="
w-full
bg-white
text-black
rounded-xl
p-4
mt-4
font-bold
"

>

Save Settings

</button>


</div>



</div>

  );


}