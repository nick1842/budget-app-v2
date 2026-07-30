export function getWeekStart(){

const now = new Date();


const day = now.getDay();
// Sunday = 0


const start = new Date(now);


start.setDate(
now.getDate() - day
);


start.setHours(
0,
0,
0,
0
);


return start;

}





export function getWeekEnd(){

const start = getWeekStart();


const end = new Date(start);


end.setDate(
start.getDate() + 7
);


return end;

}





export function isThisWeek(date:string | Date){


const checkDate = new Date(date);


return (

checkDate >= getWeekStart()

&&

checkDate < getWeekEnd()

);


}





export function getWeekRange(){


return {

start:getWeekStart(),

end:getWeekEnd()

};


}