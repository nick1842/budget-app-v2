"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";
import { formatMoney } from "@/lib/formatMoney";
import { getWeekStart } from "@/lib/week";


export default function HomeGasCard() {

  const [miles, setMiles] = useState(0);
  const [cost, setCost] = useState(0);



  async function loadGas() {

    const { data, error } = await supabase
      .from("gas_logs")
      .select("*")
      .order("created_at", {
        ascending: false
      });


    if (error) {
      console.log(error);
      return;
    }


    const start = getWeekStart();


    const weekly = (data || []).filter((trip) =>
      new Date(trip.created_at) >= start
    );


    setMiles(
      weekly.reduce(
        (total, trip) =>
          total + Number(trip.miles),
        0
      )
    );


    setCost(
      weekly.reduce(
        (total, trip) =>
          total + Number(trip.cost),
        0
      )
    );


  }





  useEffect(() => {

    loadGas();


    window.addEventListener(
      "refresh-data",
      loadGas
    );


    return () => {

      window.removeEventListener(
        "refresh-data",
        loadGas
      );

    };


  }, []);






  return (

    <div className="
      bg-zinc-900
      rounded-[28px]
      p-5
      mt-5
    ">


      <h2 className="
        text-xl
        font-bold
      ">

        ⛽ Gas This Week

      </h2>




      <div className="
        grid
        grid-cols-2
        gap-3
        mt-5
      ">


        <div className="
          bg-zinc-800
          rounded-2xl
          p-4
        ">

          <p className="
            text-zinc-500
            text-sm
          ">

            Distance

          </p>


          <p className="
            text-2xl
            font-bold
          ">

            {miles} mi

          </p>


        </div>





        <div className="
          bg-zinc-800
          rounded-2xl
          p-4
        ">


          <p className="
            text-zinc-500
            text-sm
          ">

            Cost

          </p>


          <p className="
            text-2xl
            font-bold
            text-emerald-400
          ">

            {formatMoney(cost)}

          </p>


        </div>


      </div>


    </div>

  );


}