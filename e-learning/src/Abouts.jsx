import { useState,useEffect } from "react";

function About(){
    const [count,setCount] = useState(0);
    useEffect(
        ()=> {document.title = `You clicked ${count} times`;},[count]
    )
    return(
        <>
        <h1>hello my name is universal informatics </h1>
        <button onClick={()=>setCount((x)=>x+1)}>click me</button>
        </>
    )
};

export default About;