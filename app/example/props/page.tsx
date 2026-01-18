"use client";

import { useState } from "react";

export default function Page(){
    return(
        <div></div>
    );
}

function ParentComponent(){
    const count= 1;
    const [number, setNumber] = useState(0)
    const title = "From Parents";
    return(
        <div>
        <button onClick={() => setNumber(number +1)} >Increment</button>
        <ChildComponent count={count} number={number} title={title}/>
        </div>
    );
}
function ChildComponent({count, number, title}:
    {count: number; number: number; title: string}){
    return(
        <div>Count is: {count}, Number is: {number}
        {/* <GrandChildComponent title={title}/> */}
        </div>
    );
}
interface Props{
    title: string;
}
function GrandChildComponent({title}: Props){
    return(
        <div>{title}</div>
    );
}