"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  ArrowLeftRight,
  Wallet,
  PiggyBank,
  Fuel
} from "lucide-react";


const tabs = [

  {
    name:"Home",
    href:"/",
    icon:Home
  },

  {
    name:"Transactions",
    href:"/transactions",
    icon:ArrowLeftRight
  },

  {
    name:"Budgets",
    href:"/budgets",
    icon:Wallet
  },

  {
    name:"Savings",
    href:"/savings",
    icon:PiggyBank
  },

  {
    name:"Gas",
    href:"/gas",
    icon:Fuel
  }

];



export default function BottomNav(){


const pathname = usePathname();



return (

<nav

className="
fixed
bottom-5
left-1/2
-translate-x-1/2
w-[calc(100%-32px)]
max-w-md
bg-zinc-900/90
backdrop-blur-xl
border
border-white/10
rounded-[32px]
px-2
py-2
z-50
shadow-2xl
"

>


<div

className="
flex
items-center
justify-between
"

>


{

tabs.map((tab)=>{


const Icon = tab.icon;

const active =
pathname === tab.href;



return (

<Link

key={tab.href}

href={tab.href}

className={`
flex-1
flex
flex-col
items-center
justify-center
gap-1
rounded-2xl
py-3
transition-all

${
active

?

"bg-emerald-400 text-black"

:

"text-zinc-400"

}

`}

>


<Icon

size={22}

strokeWidth={2}

/>



<span

className="
text-[10px]
font-semibold
"

>

{tab.name}

</span>



</Link>

);


})

}



</div>


</nav>

);


}