import { useEffect, useState } from "react"
import Home from "./Components/Home"

let useWitdh = () =>{
  let [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    window.addEventListener("resize", () => setWidth(window.innerWidth))
    
    return window.removeEventListener("resize", () => setWidth(window.innerWidth));
  }, [])
  return width;
}


function App() {
  let width = useWitdh();
  return (
    <>
    <img src="/images/pattern-squiggly-line-top.svg" alt="pattern-squiggly-line-top" className="w-[50%] absolute top-0 left-[50%] sm:w-[50%] md:left-[70%] md:w-[30%] lg:w-[20%] lg:left-[80%] " />
    <img src="/images/pattern-circle.svg" alt="pattern circle" className="bg-transparent absolute top-[-25%] left-0" />
    <img src="/images/pattern-circle.svg" alt="pattern circle" className="bg-transparent absolute top-[60%] left-[60%] " />
    <img src="/images/pattern-lines.svg" alt="lines" className="absolute "/>
    <img src={width < 600 ? "/images/pattern-squiggly-line-bottom-mobile-tablet.svg" : "/images/pattern-squiggly-line-bottom-desktop.svg"} alt="pattern-squiggly-line-bottom" 
    className="absolute z-2 w-[40%] h-[40%] md:top-[65%] lg:top-[65%] sm:top-[90%] top-[90%]"
    />
    <Home />
    </>
  )
}

export default App
