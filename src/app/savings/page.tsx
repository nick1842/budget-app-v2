"use client";

import SavingsGoals from "@/components/SavingsGoals";


export default function SavingsPage(){

return (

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
Savings
</h1>


<SavingsGoals />


</main>

);

}