
import { useState } from "react";

export default function App(){
  const [token,setToken]=useState("");
  return (
    <div>
      <h2>Intern Assignment UI</h2>
      <button onClick={()=>alert("Connect APIs here")}>Test</button>
    </div>
  );
}
