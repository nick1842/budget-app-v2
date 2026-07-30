"use client";

import { useState } from "react";


export default function PullRefresh({

children

}:{

children: React.ReactNode;

}) {


const [refreshing,setRefreshing] = useState(false);



async function refresh(){


if(refreshing)
return;



setRefreshing(true);



window.dispatchEvent(
new Event("refresh-data")
);



setTimeout(()=>{

setRefreshing(false);

},700);


}





return (

<div

onTouchEnd={refresh}

className="
min-h-screen
"

>


{

refreshing && (

<div

className="
fixed
top-5
left-1/2
-translate-x-1/2
z-[999]
"

>

<div

className="
w-12
h-12
rounded-full
bg-zinc-900
border
border-white/10
flex
items-center
justify-center
shadow-xl
"

>


<div

className="
w-5
h-5
rounded-full
border-2
border-emerald-400
border-t-transparent
animate-spin
"

/>


</div>


</div>

)


}



{children}


</div>

);

}