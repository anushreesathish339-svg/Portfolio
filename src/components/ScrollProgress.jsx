import { useEffect, useState } from "react";

export default function ScrollProgress() {

  const [progress,setProgress]=useState(0);

  useEffect(()=>{

    const updateScroll=()=>{

      const scrollTop=window.scrollY;

      const height=
        document.documentElement.scrollHeight-
        document.documentElement.clientHeight;

      setProgress((scrollTop/height)*100);

    };

    window.addEventListener("scroll",updateScroll);

    return ()=>window.removeEventListener("scroll",updateScroll);

  },[]);

  return(

    <div
      className="scroll-progress"
      style={{width:`${progress}%`}}
    />

  );

}