import { useState } from "react";

import About from "./Aboutus";
import Help from "./Help";

function Home(){
    const [page , setPage] = useState("")
    return(
        <>
        <h1>E-leaning platform </h1>
        <button onClick={()=>setPage('About')}>About</button>
        <button onClick={()=>setPage('Help')}>Help</button>

        {page =='About' && <About/>}
        {page =='Help' && <Help/>}
        </>
    );
}


export default Home;