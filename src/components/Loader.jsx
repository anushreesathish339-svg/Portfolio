import { useEffect, useState } from "react";

export default function Loader(){

const[loading,setLoading]=useState(true);

useEffect(()=>{

const timer=setTimeout(()=>{

setLoading(false);

},1800);

return()=>clearTimeout(timer);

},[]);

if(!loading) return null;

return(

<div className="loader">

<h1>AG</h1>

<p>Loading Portfolio...</p>

<div className="loader-bar">

<div className="loader-fill"></div>

</div>

</div>

);

}