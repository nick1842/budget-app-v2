"use client";

import BalanceCard from "@/components/BalanceCard";
import Card from "@/components/Card";
import HomeGasCard from "@/components/HomeGasCard";
import RecentTransactions from "@/components/RecentTransactions";


export default function HomePage() {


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
Dashboard
</h1>





<div className="
space-y-5
">


{/* Balance */}

<BalanceCard />





{/* Weekly Budget */}

<Card />





{/* Gas */}

<HomeGasCard />





{/* Recent Transactions */}

<RecentTransactions />



</div>


</main>

);

}