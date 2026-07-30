import type { Metadata } from "next";
import "./globals.css";

import BottomNav from "@/components/BottomNav";
import PullRefresh from "@/components/PullRefresh";



export const metadata: Metadata = {

title:"Budget",

description:"Personal finance tracker"

};



export default function RootLayout({

children,

}:Readonly<{

children:React.ReactNode;

}>) {


return (

<html lang="en">


<body>


<PullRefresh>


<div

className="
min-h-screen
bg-black
text-white
pb-28
"

>

{children}

</div>


</PullRefresh>



<BottomNav />


</body>


</html>

);

}