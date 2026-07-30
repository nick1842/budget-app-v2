"use client";

import GasTracker from "@/components/GasTracker";


export default function GasPage(){

return(

<main
className="
min-h-screen
bg-black
text-white
px-5
pt-8
pb-32
max-w-md
mx-auto
"
>


<h1
className="
text-4xl
font-bold
mb-6
"
>
Gas Tracker
</h1>


<GasTracker />


</main>

);

}